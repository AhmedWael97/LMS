import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { Book } from "../entity/book.entity";
import { CreateBookDto } from "../Dto/createBookDto";
import { UpdateBookDto } from "../Dto/updateBookDto";

@Injectable()
export class BookService {
    constructor(
        @Inject('BOOK_REPO')
        private book_repositry: Repository<Book>,
    ) {}

    async findAll(): Promise<Book[]> {
        return this.book_repositry.find();
    }

    // Search by title, author, or ISBN (any combination)
    async search(title?: string, author?: string, ISBN?: number): Promise<Book[]> {
        const where: any = {};
        if (title)  where.title  = title;
        if (author) where.author = author;
        if (ISBN)   where.ISBN   = ISBN;
        return this.book_repositry.find({ where });
    }

    async findOne(id: number): Promise<Book> {
        const book = await this.book_repositry.findOne({ where: { id } });
        if (!book) throw new NotFoundException(`Book #${id} not found`);
        return book;
    }

    async createBook(book: CreateBookDto): Promise<Book> {
        const newBook = this.book_repositry.create({ ...book, taken: false });
        return this.book_repositry.save(newBook);
    }

    async updateBook(id: number, updateData: Partial<UpdateBookDto>): Promise<string> {
        await this.findOne(id);
        await this.book_repositry.update(id, updateData);
        return `Book with ID ${id} has been updated.`;
    }

    async deleteBook(id: number): Promise<string> {
        await this.findOne(id);
        await this.book_repositry.delete(id);
        return `Book with ID ${id} has been deleted.`;
    }
}