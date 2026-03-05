import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, Min } from "class-validator";

export class UpdateBookDto {
    @ApiPropertyOptional()
    @IsOptional()
    title?: string;

    @ApiPropertyOptional()
    @IsOptional()
    author?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    ISBN?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    @Min(0)
    available_qty?: number;

    @ApiPropertyOptional()
    @IsOptional()
    shelf_location?: string;
}