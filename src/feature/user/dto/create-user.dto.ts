import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsString, MinLength } from "class-validator";
import { UserRoles } from "../../../core/db/enum/user-roles.enum";

export class CreateUserDto {
    @ApiProperty()
    @IsEmail()
    email: string

    @ApiProperty()
    @IsString()
    @MinLength(4)
    password: string

    @ApiProperty({ enum: UserRoles })
    @IsEnum(UserRoles)
    role: UserRoles
}
