import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";

import { UserEntity } from "../../auth/decorators/index.js";
import { GqlAuthGuard } from "../../auth/guards/gql-auth.guard.js";
import { DbService } from "../../database/db.service.js";
import { CreateTodoInput } from "../dto/create-todo.input.js";
import { UpdateTodoInput } from "../dto/update-todo.input.js";
import { Todo } from "../models/todo.model.js";

@Resolver(() => Todo)
export class TodoResolver {
  constructor(private readonly db: DbService) {}

  @Query(() => String)
  hello(): string {
    return "Hello GraphQL!";
  }

  @Query(() => [Todo])
  todos() {
    return this.db.prisma.todo.findMany();
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Todo)
  createTodo(
    @UserEntity() user: { id: string },
    @Args("input") input: CreateTodoInput
  ) {
    return this.db.prisma.todo.create({
      data: { ...input, authorId: user.id },
    });
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Todo)
  updateTodo(@Args("input") input: UpdateTodoInput) {
    const { id, ...data } = input;
    return this.db.prisma.todo.update({ data, where: { id } });
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Boolean)
  async deleteTodo(@Args("id") id: string): Promise<boolean> {
    await this.db.prisma.todo.delete({ where: { id } });
    return true;
  }
}
