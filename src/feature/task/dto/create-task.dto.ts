import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateTaskDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    description: string

    @ApiProperty({ required: false })
    @IsString()
    @MaxLength(1000)
    comment?: string
}
