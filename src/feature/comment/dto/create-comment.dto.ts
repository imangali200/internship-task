import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, IsUUID } from "class-validator";

export class CreateCommentDto {
    @ApiProperty()
    @IsUUID()
    @IsNotEmpty()
    task_id: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    text: string
}
