import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";

import { RestAuthGuard } from "../../auth/guards/rest-auth.guard.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { DbService } from "../../database/db.service.js";
import { CreateTodoDto } from "./dto/create-todo.dto.js";
import { UpdateTodoDto } from "./dto/update-todo.dto.js";

@ApiTags("Todos")
@Controller("todos")
@UseGuards(RestAuthGuard)
export class TodoController {
  constructor(private readonly db: DbService) {}

  @Get()
  @ApiBearerAuth()
  @ApiOperation({ summary: "/api/todos" })
  @ApiOkResponse({ description: "Returns all todos" })
  @ApiUnauthorizedResponse({ description: "Unauthorized" })
  findAll() {
    return this.db.prisma.todo.findMany();
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: "/api/todos" })
  @ApiCreatedResponse({ description: "Todo created successfully" })
  @ApiUnauthorizedResponse({ description: "Unauthorized" })
  create(
    @Body({ schema: CreateTodoDto.schema }) input: CreateTodoDto,
    @CurrentUser() user: { id: string }
  ) {
    return this.db.prisma.todo.create({
      data: { ...input, authorId: user.id },
    });
  }

  @Put(":id")
  @ApiBearerAuth()
  @ApiOperation({ summary: "/api/todos/{id}" })
  @ApiOkResponse({ description: "Todo updated successfully" })
  @ApiUnauthorizedResponse({ description: "Unauthorized" })
  update(
    @Param("id") id: string,
    @Body({ schema: UpdateTodoDto.schema }) input: UpdateTodoDto
  ) {
    return this.db.prisma.todo.update({ data: input, where: { id } });
  }

  @Delete(":id")
  @ApiBearerAuth()
  @ApiOperation({ summary: "/api/todos/{id}" })
  @ApiOkResponse({ description: "Todo deleted successfully" })
  @ApiUnauthorizedResponse({ description: "Unauthorized" })
  async delete(@Param("id") id: string) {
    await this.db.prisma.todo.delete({ where: { id } });
    return { message: "Todo deleted successfully" };
  }
}
