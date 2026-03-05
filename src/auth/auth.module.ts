import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { BasicStrategy } from "./basic.strategy";
import { UsersModule } from "../users/users.module";
import { AuthController } from "./auth.controller";

@Module({
    imports: [PassportModule, UsersModule],
    controllers: [AuthController],
    providers: [BasicStrategy],
    exports: [BasicStrategy],
})
export class AuthModule {}
