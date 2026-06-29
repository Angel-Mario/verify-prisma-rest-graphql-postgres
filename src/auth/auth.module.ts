import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { env } from "../config/env.js";
import { AuthController } from "./auth.controller.js";
import { AuthResolver } from "./auth.resolver.js";
import { AuthService } from "./auth.service.js";
import { GqlAuthGuard } from "./guards/gql-auth.guard.js";
import { GqlOptionalAuthGuard } from "./guards/gql-optional-auth.guard.js";
import { GqlRolesGuard } from "./guards/gql-roles.guard.js";
import { RestAuthGuard } from "./guards/rest-auth.guard.js";
import { RestOptionalAuthGuard } from "./guards/rest-optional-auth.guard.js";
import { RestRolesGuard } from "./guards/rest-roles.guard.js";
import { PasswordService } from "./password.service.js";
import { JwtStrategy } from "./strategies/jwt.strategy.js";

@Module({
  controllers: [AuthController],
  exports: [
    GqlAuthGuard,
    GqlOptionalAuthGuard,
    GqlRolesGuard,
    RestAuthGuard,
    RestOptionalAuthGuard,
    RestRolesGuard,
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
    GqlAuthGuard,
    GqlOptionalAuthGuard,
    GqlRolesGuard,
    JwtStrategy,
    PasswordService,
    RestAuthGuard,
    RestOptionalAuthGuard,
    RestRolesGuard,
    AuthResolver,
  ],
})
export class AuthModule {}
