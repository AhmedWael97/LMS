import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { BrrowerService } from './service/brrower.service';
import { BrrowerProvider } from './brrower.provider';
import { BrrowerController } from './brrower.controller';

@Module({
    imports: [DatabaseModule],
    controllers: [BrrowerController],
    providers: [...BrrowerProvider, BrrowerService],
})
export class BrrowerModule {}
