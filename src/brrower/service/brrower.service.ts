import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Brrower } from "../entity/brrower.entity";
import { Repository } from "typeorm";
import { CreateBrrowerDto } from "../Dto/createBrrowerDto";
import { UpdateBrrowerDto } from "../Dto/updateBrrowerDto";

@Injectable()
export class BrrowerService {

    constructor(
        @Inject('BRROWER_REPO')
        private brrower_repositry: Repository<Brrower>,
    ) {}

    async findAll(): Promise<Brrower[]> {
        return this.brrower_repositry.find();
    }

    async findOne(id: number): Promise<Brrower> {
        const brrower = await this.brrower_repositry.findOne({ where: { id } });
        if (!brrower) throw new NotFoundException(`Borrower #${id} not found`);
        return brrower;
    }

    async createBrrower(dto: CreateBrrowerDto): Promise<Brrower> {
        const brrower = this.brrower_repositry.create({
            ...dto,
            registered_date: new Date(),
        });
        return this.brrower_repositry.save(brrower);
    }

    async updateBrrower(id: number, updateData: UpdateBrrowerDto): Promise<string> {
        await this.findOne(id);
        await this.brrower_repositry.update(id, updateData);
        return `Borrower with ID ${id} has been updated.`;
    }

    async deleteBrrower(id: number): Promise<string> {
        await this.findOne(id);
        await this.brrower_repositry.delete(id);
        return `Borrower with ID ${id} has been deleted.`;
    }
}
