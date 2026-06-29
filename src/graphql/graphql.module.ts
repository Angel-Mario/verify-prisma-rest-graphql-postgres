import { join } from "node:path";

import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { Module } from "@nestjs/common";
import { GraphQLModule } from "@nestjs/graphql";

import { env } from "../config/env.js";
import { TodoResolver } from "./resolvers/todo.resolver.js";

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      autoSchemaFile: join(process.cwd(), "src/schema.gql"),
      driver: ApolloDriver,
      graphiql: env.GRAPHQL_PLAYGROUND,
      sortSchema: true,
    }),
  ],
  providers: [TodoResolver],
})
export class GraphqlAppModule {}
