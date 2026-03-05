import { IsNotEmpty, IsNumber, Min } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateBookDto {
    @ApiProperty()
    @IsNotEmpty()
    title: string;

    @ApiProperty()
    @IsNotEmpty()
    author: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    ISBN: number;

    @ApiProperty()
    @IsNumber()
    @Min(0)
    available_qty: number;

    @ApiProperty()
    @IsNotEmpty()
    shelf_location: string;
}