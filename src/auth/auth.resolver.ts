import { StandardSchemaValidationPipe, UsePipes } from "@nestjs/common";
import {
  Resolver,
  Mutation,
  Args,
  Parent,
  ResolveField,
} from "@nestjs/graphql";

import { User } from "../../graphql/models/user.model.js";
import { AuthService } from "./auth.service.js";
import { LoginInput } from "./dto/login.input.js";
import { RefreshTokenInput } from "./dto/refresh-token.input.js";
import { SignupInput } from "./dto/signup.input.js";
import { Auth } from "./models/auth.model.js";
import { Token } from "./models/token.model.js";

@UsePipes(new StandardSchemaValidationPipe())
@Resolver(() => Auth)
export class AuthResolver {
  constructor(private readonly auth: AuthService) {}

  @Mutation(() => Auth)
  async signup(@Args('data') data: SignupInput) {
    data.email = data.email.toLowerCase();
    const { accessToken, refreshToken } = await this.auth.createUser(
      data
    );
    return { accessToken, refreshToken };
  }

  @Mutation(() => Auth)
  async login(
    @Args('data') { email, password }: LoginInput
  ) {
    const { accessToken, refreshToken } = await this.auth.login(
      email.toLowerCase(),
      password
    );
    return { accessToken, refreshToken };
  }

  @Mutation(() => Token)
  refreshToken(@Args() { token }: RefreshTokenInput) {
    return this.auth.refreshToken(token);
  }

  @ResolveField('user', () => User)
  user(@Parent() auth: Auth) {
    return this.auth.getUserFromToken(auth.accessToken);
  }
}
