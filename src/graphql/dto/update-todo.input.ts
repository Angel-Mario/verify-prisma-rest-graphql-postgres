import { Field, ID, InputType, PartialType } from "@nestjs/graphql";

import { CreateTodoInput } from "./create-todo.input.js";

@InputType()
export class UpdateTodoInput extends PartialType(CreateTodoInput) {
  @Field(() => ID)
  id: string;
}
