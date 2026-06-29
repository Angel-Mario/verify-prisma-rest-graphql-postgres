import { Field, InputType } from "@nestjs/graphql";

import { loginSchema } from "../schemas/login.schema.js";

@InputType()
export class LoginInput {
  static schema = loginSchema;

  @Field()
  email: string;

  @Field()
  password: string;
}
