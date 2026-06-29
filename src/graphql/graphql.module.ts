import { Module } from "@nestjs/common";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "path";
import { env } from "../config/env.js";
import { TodoResolver } from "./resolvers/todo.resolver.js";

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), "src/schema.gql"),
      graphiql: env.GRAPHQL_PLAYGROUND,
      sortSchema: true,
    }),
  ],
  providers: [
    TodoResolver,
  ],
})
export class GraphqlAppModule {}
