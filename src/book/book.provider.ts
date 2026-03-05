
import { DataSource } from 'typeorm';
import { Book } from './entity/book.entity';

export const BookProviders = [
  {
    provide: 'BOOK_REPO',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Book),
    inject: ['DATA_SOURCE'],
  },
];
