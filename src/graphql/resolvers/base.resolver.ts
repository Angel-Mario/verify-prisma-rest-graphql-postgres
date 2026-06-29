import { Args, ID, Mutation, Query } from "@nestjs/graphql";

export abstract class BaseResolver<T, C, U> {
  protected abstract get dbService(): unknown;

  @Query(() => [Object])
  findAll(): Promise<T[]> {
    return [];
  }

  @Mutation(() => Object)
  create(@Args("input") input: C): Promise<T> {
    return input as unknown as T;
  }

  @Mutation(() => Boolean)
  delete(@Args("id", { type: () => ID }) _id: string): Promise<boolean> {
    return true;
  }

  protected abstract getEntityClass(): new () => T;
}
