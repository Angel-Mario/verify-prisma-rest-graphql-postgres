import { Logger, StandardSchemaValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { apiReference } from "@scalar/nestjs-api-reference";

import { AppModule } from "./app.module.js";
import { env } from "./config/env.js";
import { createDocs } from "./docs/create-docs.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: env.CORS_ORIGIN,
  });
  app.setGlobalPrefix("api");
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.enableShutdownHooks();

  const docsPath = "/docs";
  app.use(
    docsPath,
    apiReference({
      content: await createDocs(app, {
        description: "verify-prisma-rest-graphql-postgres NestJS application",
        integrations: {
          zod: {
            withFastify: false,
          },
        },
        title: "VerifyPrismaRestGraphqlPostgres API",
        version: "1.0.0",
      }),
      pageTitle: "VerifyPrismaRestGraphqlPostgres API Docs",
      theme: "default",
    })
  );
  Logger.log(
    `Swagger documentation available at http://localhost:${env.PORT ?? 3000}${docsPath}`,
    "SwaggerDocs"
  );
  await app.listen(env.PORT ?? 3000);
  Logger.log(
    `Started backend server on http://localhost:${env.PORT ?? 3000}/api`,
    "Main"
  );
}
await bootstrap();
