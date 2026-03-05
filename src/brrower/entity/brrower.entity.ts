import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity()

export class Brrower {
    @PrimaryGeneratedColumn()
    id: number;


    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    phone: string;

    @Column()
    registered_date: Date;

}