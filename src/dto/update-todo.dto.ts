import { IsBoolean, IsString } from 'class-validator';

export class UpdateTodoDto {
  @IsString()
  title?: string;

  @IsBoolean()
  complete?: boolean;
}
