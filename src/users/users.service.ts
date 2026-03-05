import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "./entity/user.entity";
import * as bcrypt from "bcryptjs";

@Injectable()
export class UsersService implements OnModuleInit {

    constructor(
        @Inject('USER_REPO')
        private readonly userRepo: Repository<User>,
    ) {}

    // Seed the default admin user on startup
    async onModuleInit() {
        const existing = await this.userRepo.findOne({ where: { username: 'admin' } });
        if (!existing) {
            const hashed = await bcrypt.hash('admin', 10);
            await this.userRepo.save(this.userRepo.create({ username: 'admin', password: hashed }));
        }
    }

    async findOne(username: string): Promise<User | null> {
        return this.userRepo.findOne({ where: { username } });
    }

    async validateUser(username: string, password: string): Promise<Omit<User, 'password'> | null> {
        const user = await this.findOne(username);
        if (user && await bcrypt.compare(password, user.password)) {
            const { password: _, ...result } = user;
            return result;
        }
        return null;
    }
}
