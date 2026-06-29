import { Field, InputType } from "@nestjs/graphql";

import { signupSchema } from "../schemas/signup.schema.js";

@InputType()
export class SignupInput {
  static schema = signupSchema;

  @Field()
  email: string;

  @Field()
  password: string;

  @Field({ nullable: true })
  firstname?: string;

  @Field({ nullable: true })
  lastname?: string;
}
