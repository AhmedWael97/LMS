import {Entity, Column, PrimaryGeneratedColumn, Index, Unique} from 'typeorm';


@Entity()

export class Book {

    @PrimaryGeneratedColumn()
    id: number;

    // Adding Index to improve searching functons
    @Index('book-title-index')
    @Column()
    title: string;


    @Index('book-author-index')
    @Column()
    author: string;


    @Index('book-ISBN-index')
    @Column()
    ISBN: Number;


    @Column()
    available_qty: Number;


    @Column()
    shelf_location: String;


    @Column()
    taken: boolean;

}