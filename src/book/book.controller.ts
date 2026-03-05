import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import { BookService } from "./service/book.service";
import { CreateBookDto } from "./Dto/createBookDto";
import { UpdateBookDto } from "./Dto/updateBookDto";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Books')
@Controller('book')
export class BookController {

    constructor(private bookService: BookService) {}

    @Get()
    @ApiOperation({ summary: 'List all books' })
    @ApiResponse({ status: 200, description: 'Returns all books.' })
    getAllBooks() {
        return this.bookService.findAll();
    }

    @Get('search')
    @ApiOperation({ summary: 'Search books by title, author, or ISBN' })
    @ApiQuery({ name: 'title',  required: false })
    @ApiQuery({ name: 'author', required: false })
    @ApiQuery({ name: 'ISBN',   required: false, type: Number })
    @ApiResponse({ status: 200, description: 'Returns matching books.' })
    searchBooks(
        @Query('title')  title?: string,
        @Query('author') author?: string,
        @Query('ISBN')   ISBN?: number,
    ) {
        return this.bookService.search(title, author, ISBN);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a book by ID' })
    @ApiResponse({ status: 200, description: 'Returns the book.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    getBook(@Param('id') id: number) {
        return this.bookService.findOne(id);
    }

    @Post()
    @ApiOperation({ summary: 'Add a new book' })
    @ApiResponse({ status: 201, description: 'Book created successfully.' })
    createBook(@Body() dto: CreateBookDto) {
        return this.bookService.createBook(dto);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a book' })
    @ApiResponse({ status: 200, description: 'Book updated successfully.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    updateBook(@Param('id') id: number, @Body() updateData: UpdateBookDto) {
        return this.bookService.updateBook(id, updateData);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a book' })
    @ApiResponse({ status: 200, description: 'Book deleted successfully.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    deleteBook(@Param('id') id: number) {
        return this.bookService.deleteBook(id);
    }
}
