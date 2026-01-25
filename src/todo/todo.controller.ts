import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTodoDto } from '../dto/create-todo.dto';
import { TodoDto } from '../dto/todo.dto';
import { UpdateTodoDto } from '../dto/update-todo.dto';
import { TodoService } from './todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}
  @Get()
  @HttpCode(200)
  getTodods(): TodoDto[] {
    return this.todoService.findAll();
  }

  @Get(':id')
  @HttpCode(200)
  getTodoById(@Param('id') id: number): TodoDto {
    return this.todoService.findById(+id);
  }

  @Post()
  @HttpCode(201)
  createTodo(@Body() createTodoDTO: CreateTodoDto): CreateTodoDto[] {
    return [
      ...this.todoService.findAll(),
      this.todoService.create(createTodoDTO),
    ];
  }

  @Patch(':id')
  @HttpCode(200)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
  ) {
    console.log(id, updateTodoDto);
    return this.todoService.update(+id, updateTodoDto);
  }

  @Delete(':id')
  @HttpCode(200)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.delete(+id);
  }
}
