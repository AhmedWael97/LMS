import { Book } from "../../book/entity/book.entity";
import { Brrower } from "../../brrower/entity/brrower.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BrroweringProccess {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Brrower, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'brrower_id' })
    brrower: Brrower;

    @ManyToOne(() => Book, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'book_id' })
    book: Book;

    @Column({ type: 'datetime' })
    brrow_date: Date;

    // Due date is set to 14 days after borrow date by default
    @Column({ type: 'datetime' })
    return_date: Date;

    @Column({ default: false })
    returned: boolean;
}


