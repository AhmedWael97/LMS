import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsPositive } from "class-validator";

export class CheckoutDto {
    @ApiProperty({ description: 'ID of the borrower' })
    @IsInt()
    @IsPositive()
    brrower_id: number;

    @ApiProperty({ description: 'ID of the book to borrow' })
    @IsInt()
    @IsPositive()
    book_id: number;
}
