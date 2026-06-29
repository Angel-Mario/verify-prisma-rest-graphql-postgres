import { Body, Controller, Post } from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";

import { AuthService } from "./auth.service.js";
import { LoginInput } from "./dto/login.input.js";
import { RefreshTokenInput } from "./dto/refresh-token.input.js";
import { SignupInput } from "./dto/signup.input.js";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("signup")
  @ApiOperation({ summary: "/api/auth/signup" })
  @ApiCreatedResponse({ description: "User registered successfully" })
  signup(@Body({ schema: SignupInput.schema }) data: SignupInput) {
    data.email = data.email.toLowerCase();
    return this.auth.createUser(data);
  }

  @Post("login")
  @ApiOperation({ summary: "/api/auth/login" })
  @ApiCreatedResponse({ description: "User logged in successfully" })
  @ApiUnauthorizedResponse({ description: "Invalid credentials" })
  login(@Body({ schema: LoginInput.schema }) { email, password }: LoginInput) {
    return this.auth.login(email.toLowerCase(), password);
  }

  @Post("refresh")
  @ApiOperation({ summary: "/api/auth/refresh" })
  refreshToken(
    @Body({ schema: RefreshTokenInput.schema }) { token }: RefreshTokenInput
  ) {
    return this.auth.refreshToken(token);
  }
}
