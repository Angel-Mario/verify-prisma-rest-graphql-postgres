import { Field, ObjectType, registerEnumType } from "@nestjs/graphql";

import { BaseModel } from "./base.model.js";
// oxlint-disable-next-line import/no-cycle
import { Todo } from "./todo.model.js";

export enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
}

registerEnumType(Role, { name: "Role" });

@ObjectType()
export class User extends BaseModel {
  @Field()
  email: string;

  @Field(() => String, { nullable: true })
  firstname: string | null;

  @Field(() => String, { nullable: true })
  lastname: string | null;

  @Field(() => Role)
  role: Role;

  @Field(() => [Todo], { nullable: "items" })
  todos: Todo[];
}
