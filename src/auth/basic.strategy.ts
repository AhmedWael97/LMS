import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { BasicStrategy as Strategy } from "passport-http";
import { UsersService } from "../users/users.service";

@Injectable()
export class BasicStrategy extends PassportStrategy(Strategy) {

    constructor(private readonly usersService: UsersService) {
        super();
    }

    async validate(username: string, password: string) {
        const user = await this.usersService.validateUser(username, password);
        if (!user) throw new UnauthorizedException('Invalid credentials');
        return user;
    }
}
