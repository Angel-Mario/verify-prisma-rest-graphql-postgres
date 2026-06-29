import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";

import { DbService } from "../database/db.service.js";
import { CreateTodoInput } from "../dto/create-todo.input.js";
import { UpdateTodoInput } from "../dto/update-todo.input.js";

@Resolver()
export class TodoResolver {
  constructor(private readonly db: DbService) {}

  @Query(() => String)
  hello(): Promise<string> {
    return "Hello GraphQL!";
  }

  @Query(() => [Todo])
  todos(): Promise<Todo[]> {
    return this.db.todo.findMany();
  }

  @Mutation(() => Todo)
  createTodo(@Args("input") input: CreateTodoInput): Promise<Todo> {
    return this.db.todo.create({ data: input });
  }

  @Mutation(() => Todo)
  updateTodo(@Args("input") input: UpdateTodoInput): Promise<Todo> {
    const { id, ...data } = input;
    return this.db.todo.update({ data, where: { id } });
  }

  @Mutation(() => Boolean)
  async deleteTodo(@Args("id") id: string): Promise<boolean> {
    await this.db.todo.delete({ where: { id } });
    return true;
  }
}
