import { DatabaseModule } from "../database/database.module";
import { BookProviders } from "./book.provider";
import { Module } from "@nestjs/common";
import { BookService } from "./service/book.service";
import { BookController } from "./book.controller";

@Module({
    imports: [DatabaseModule],
    controllers: [BookController],
    providers: [...BookProviders, BookService]
})

export class BookModule {}