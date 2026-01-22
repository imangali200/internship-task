import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class AuthDto{
   @IsString()
   @ApiProperty({example:"example@gmail.com",description:"write your email"})
   email:string
   
   @IsString()
   @ApiProperty({example:'qwert123'})
   password:string
}