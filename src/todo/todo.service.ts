import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTodoDto } from 'src/dto/create-todo.dto';
import { UpdateTodoDto } from 'src/dto/update-todo.dto';
import { TodoDto } from '../dto/todo.dto';

@Injectable()
export class TodoService {
  private todos: TodoDto[] = [
    {
      id: 1,
      title: 'First Todo',
      complete: false,
    },
  ];

  findAll(): TodoDto[] {
    return this.todos;
  }

  findById(id): TodoDto {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }
    return todo;
  }

  create(createTodoDTO: CreateTodoDto): TodoDto {
    if (!createTodoDTO.title) {
      throw new BadRequestException('Title is required');
    }

    const newTodo: TodoDto = {
      id: this.todos.length + 1,
      title: createTodoDTO.title,
      complete: false,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    console.log(id);
    const todo = this.findById(id);
    console.log(id);

    if (updateTodoDto.title !== undefined) {
      todo.title = updateTodoDto.title;
    }

    if (updateTodoDto.complete !== undefined) {
      todo.complete = updateTodoDto.complete;
    }

    return todo;
  }

  delete(id: number) {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException('Todo not found');
    }
    this.todos.splice(index, 1);
    return { message: 'Todo deleted successfully' };
  }
}
