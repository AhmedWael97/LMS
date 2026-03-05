import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { BrroweringProcessProvider } from './brrowering-process.provider';
import { BrroweringProcessService } from './service/brrowering-process.service';
import { BrroweringProcessController } from './brrowering-process.controller';
import { DataSource } from 'typeorm';
import { Book } from '../book/entity/book.entity';
import { Brrower } from '../brrower/entity/brrower.entity';

@Module({
    imports: [DatabaseModule],
    controllers: [BrroweringProcessController],
    providers: [
        BrroweringProcessProvider,
        {
            provide: 'BOOK_REPO_IN_BORROW',
            useFactory: (ds: DataSource) => ds.getRepository(Book),
            inject: ['DATA_SOURCE'],
        },
        {
            provide: 'BRROWER_REPO_IN_BORROW',
            useFactory: (ds: DataSource) => ds.getRepository(Brrower),
            inject: ['DATA_SOURCE'],
        },
        BrroweringProcessService,
    ],
})
export class BrroweringProcessModule {}
