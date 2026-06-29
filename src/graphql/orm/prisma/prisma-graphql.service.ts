import { Injectable, OnModuleInit } from "@nestjs/common";

import { PrismaClient } from "../database/orm/prisma/generated/client/index.js";

@Injectable()
export class PrismaGraphqlService extends PrismaClient implements OnModuleInit {
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }
}
