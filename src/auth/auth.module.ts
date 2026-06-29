import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { env } from "../config/env.js";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.service.js";
import { RestAuthGuard } from "./guards/rest-auth.guard.js";
import { PasswordService } from "./password.service.js";
import { JwtStrategy } from "./strategies/jwt.strategy.js";
import { AuthResolver } from "./auth.resolver.js";
import { GqlAuthGuard } from "./guards/gql-auth.guard.js";

@Module({
  controllers: [AuthController],
  exports: [
    RestAuthGuard,
    GqlAuthGuard,
  ],
  imports: [
    PassportModule.register({ defaultStrategy: "jwt" }),
    JwtModule.register({
      secret: env.JWT_ACCESS_SECRET,
      signOptions: { expiresIn: "15m" },
    }),

  ],
  providers: [
    AuthService,
    JwtStrategy,
    PasswordService,
    RestAuthGuard,
    AuthResolver,
    GqlAuthGuard,
  ],
})
export class AuthModule {}
