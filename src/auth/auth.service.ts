import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { env } from "../config/env.js";
import { PasswordService } from "./password.service.js";

import { DbService } from "../database/db.service.js";

import type { SignupInput } from "./dto/signup.input.js";

interface TokenPayload {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly db: DbService,
    private readonly jwtService: JwtService,
    private readonly passwordService: PasswordService,
  ) {}

  async createUser(payload: SignupInput): Promise<TokenPayload> {
    const hashedPassword = await this.passwordService.hashPassword(
      payload.password
    );
    try {
      const user = await this.db.prisma.user.create({
        data: {
          email: payload.email,
          firstname: payload.firstname ?? null,
          lastname: payload.lastname ?? null,
          password: hashedPassword,
          role: "USER",
        },
      });
      return this.generateTokens({ userId: user.id });
    } catch {
      throw new ConflictException(`Email ${payload.email} already used.`);
    }
  }

  async login(
    email: string,
    password: string
  ): Promise<TokenPayload> {
const user = await this.db.prisma.user.findUnique({
  where: { email },
});
    if (!user) {
      throw new NotFoundException("No user found for email: " + email);
    }
    const passwordValid = await this.passwordService.validatePassword(
      password,
      user.password
    );
    if (!passwordValid) {
      throw new UnauthorizedException("Invalid password");
    }
    return this.generateTokens({ userId: user.id });
  }

  validateUser(userId: string) {
    return this.db.prisma.user.findUnique({ where: { id: userId } });
  }

  getUserFromToken(token: string) {
    try {
      const payload = this.jwtService.decode<{ userId: string }>(token);
      if (!payload?.userId) return null;
      return this.validateUser(payload.userId);
    } catch {
      return null;
    }
  }

  generateTokens(payload: {
    userId: string;
  }): TokenPayload {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }

  private generateAccessToken(payload: {
    userId: string;
  }): string {
    return this.jwtService.sign(payload);
  }

  private generateRefreshToken(payload: {
    userId: string;
  }): string {
    return this.jwtService.sign(payload, {
      expiresIn: "7d",
      secret: env.JWT_REFRESH_SECRET,
    });
  }

  refreshToken(token: string) {
    try {
      const { userId } = this.jwtService.verify<{ userId: string }>(
        token,
        { secret: env.JWT_REFRESH_SECRET }
      );
      return this.generateTokens({ userId });
    } catch {
      throw new UnauthorizedException();
    }
  }
}
