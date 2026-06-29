import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CreateTodoInput } from "../dto/create-todo.input.js";
import { UpdateTodoInput } from "../dto/update-todo.input.js";
import { DbService } from "../database/db.service.js";

@Resolver()
export class TodoResolver {
  constructor(private readonly db: DbService) {}

  @Query(() => String)
  async hello(): Promise<string> {
    return "Hello GraphQL!";
  }

  @Query(() => [Todo])
  async todos(): Promise<Todo[]> {
    return this.db.todo.findMany();
  }

  @Mutation(() => Todo)
  async createTodo(
    @Args("input") input: CreateTodoInput
  ): Promise<Todo> {
    return this.db.todo.create({ data: input });
  }

  @Mutation(() => Todo)
  async updateTodo(
    @Args("input") input: UpdateTodoInput
  ): Promise<Todo> {
    const { id, ...data } = input;
    return this.db.todo.update({ where: { id }, data });
  }

  @Mutation(() => Boolean)
  async deleteTodo(@Args("id") id: string): Promise<boolean> {
    await this.db.todo.delete({ where: { id } });
    return true;
  }
}
