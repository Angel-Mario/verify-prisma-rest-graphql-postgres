import { Field, ObjectType } from "@nestjs/graphql";

import { User } from "../../graphql/models/user.model.js";
import { Token } from "./token.model.js";

@ObjectType()
export class Auth extends Token {
  @Field(() => User)
  user: User;
}
