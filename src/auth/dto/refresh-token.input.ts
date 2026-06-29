import { ArgsType, Field } from "@nestjs/graphql";
import { GraphQLJWT } from "graphql-scalars";

import { refreshTokenSchema } from "../schemas/refresh-token.schema.js";

@ArgsType()
export class RefreshTokenInput {
  static schema = refreshTokenSchema;

  @Field(() => GraphQLJWT)
  token: string;
}
