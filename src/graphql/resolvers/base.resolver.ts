import { Args, ID, Mutation, Query } from "@nestjs/graphql";

export abstract class BaseResolver<T, C, U> {
  protected abstract get dbService(): unknown;

  @Query(() => [Object])
  async findAll(): Promise<T[]> {
    return [];
  }

  @Mutation(() => Object)
  async create(
    @Args("input") input: C
  ): Promise<T> {
    return input as unknown as T;
  }

  @Mutation(() => Boolean)
  async delete(@Args("id", { type: () => ID }) id: string): Promise<boolean> {
    return true;
  }

  protected abstract getEntityClass(): new () => T;
}
