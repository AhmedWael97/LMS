import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { UserProviders } from "./users.provider";
import { UsersService } from "./users.service";

@Module({
    imports: [DatabaseModule],
    providers: [...UserProviders, UsersService],
    exports: [UsersService],
})
export class UsersModule {}
