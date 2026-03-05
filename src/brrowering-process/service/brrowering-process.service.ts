import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { BrroweringProccess } from "../entity/brrowering-proccess.entity";
import { Repository, Between, LessThan } from "typeorm";
import { Book } from "../../book/entity/book.entity";
import { Brrower } from "../../brrower/entity/brrower.entity";
import { CheckoutDto } from "../Dto/checkout.dto";
import * as ExcelJS from "exceljs";
import type { Response } from "express";

@Injectable()
export class BrroweringProcessService {

    constructor(
        @Inject('BrroweringProcessRepository')
        private readonly borrowRepo: Repository<BrroweringProccess>,
        @Inject('BOOK_REPO_IN_BORROW')
        private readonly bookRepo: Repository<Book>,
        @Inject('BRROWER_REPO_IN_BORROW')
        private readonly brrowerRepo: Repository<Brrower>,
    ) {}

    // ─── Checkout a book ──────────────────────────────────────────────────────
    async checkout(dto: CheckoutDto): Promise<BrroweringProccess> {
        const book = await this.bookRepo.findOne({ where: { id: dto.book_id } });
        if (!book) throw new NotFoundException(`Book #${dto.book_id} not found`);
        if (Number(book.available_qty) < 1) throw new BadRequestException(`Book "${book.title}" is not available`);

        const brrower = await this.brrowerRepo.findOne({ where: { id: dto.brrower_id } });
        if (!brrower) throw new NotFoundException(`Borrower #${dto.brrower_id} not found`);

        const borrow_date = new Date();
        const return_date = new Date();
        return_date.setDate(return_date.getDate() + 14); // due in 14 days

        // decrease available qty and mark taken
        await this.bookRepo.update(dto.book_id, {
            available_qty: Number(book.available_qty) - 1,
            taken: Number(book.available_qty) - 1 === 0,
        });

        const process = this.borrowRepo.create({ brrower, book, brrow_date: borrow_date, return_date, returned: false });
        return this.borrowRepo.save(process);
    }

    // ─── Return a book ────────────────────────────────────────────────────────
    async returnBook(borrowId: number): Promise<string> {
        const borrow = await this.borrowRepo.findOne({ where: { id: borrowId }, relations: ['book'] });
        if (!borrow) throw new NotFoundException(`Borrow record #${borrowId} not found`);
        if (borrow.returned) throw new BadRequestException(`This book has already been returned`);

        await this.bookRepo.update(borrow.book.id, {
            available_qty: Number(borrow.book.available_qty) + 1,
            taken: false,
        });

        await this.borrowRepo.update(borrowId, { returned: true });
        return `Book "${borrow.book.title}" returned successfully.`;
    }

    // ─── Books currently borrowed by a borrower ───────────────────────────────
    async getCurrentByBorrower(brrower_id: number): Promise<BrroweringProccess[]> {
        return this.borrowRepo.find({
            where: { brrower: { id: brrower_id }, returned: false },
            relations: ['book', 'brrower'],
        });
    }

    // ─── All borrows by a borrower ────────────────────────────────────────────
    async getAllByBorrower(brrower_id: number): Promise<BrroweringProccess[]> {
        return this.borrowRepo.find({
            where: { brrower: { id: brrower_id } },
            relations: ['book', 'brrower'],
        });
    }

    // ─── Overdue borrows (past due date, not returned) ────────────────────────
    async getOverdue(): Promise<BrroweringProccess[]> {
        return this.borrowRepo.find({
            where: { return_date: LessThan(new Date()), returned: false },
            relations: ['book', 'brrower'],
        });
    }

    // ─── Analytical report: borrows in a specific date range ─────────────────
    async getReport(from: Date, to: Date): Promise<BrroweringProccess[]> {
        return this.borrowRepo.find({
            where: { brrow_date: Between(from, to) },
            relations: ['book', 'brrower'],
            order: { brrow_date: 'DESC' },
        });
    }

    // ─── Export helpers ───────────────────────────────────────────────────────
    private async buildWorkbook(data: BrroweringProccess[], sheetName: string): Promise<ExcelJS.Workbook> {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet(sheetName);

        sheet.columns = [
            { header: 'ID',           key: 'id',           width: 6  },
            { header: 'Borrower',     key: 'borrower',     width: 20 },
            { header: 'Book',         key: 'book',         width: 30 },
            { header: 'Borrow Date',  key: 'brrow_date',   width: 20 },
            { header: 'Due Date',     key: 'return_date',  width: 20 },
            { header: 'Returned',     key: 'returned',     width: 10 },
        ];

        data.forEach(r => {
            sheet.addRow({
                id:          r.id,
                borrower:    r.brrower?.name ?? '',
                book:        r.book?.title   ?? '',
                brrow_date:  r.brrow_date ? new Date(r.brrow_date).toISOString().slice(0,10) : '',
                return_date: r.return_date  ? new Date(r.return_date).toISOString().slice(0,10) : '',
                returned:    r.returned ? 'Yes' : 'No',
            });
        });

        return workbook;
    }

    async exportXlsx(data: BrroweringProccess[], res: Response, filename: string): Promise<void> {
        const wb = await this.buildWorkbook(data, 'Report');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.xlsx"`);
        await wb.xlsx.write(res);
        res.end();
    }

    async exportCsv(data: BrroweringProccess[], res: Response, filename: string): Promise<void> {
        const wb = await this.buildWorkbook(data, 'Report');
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
        await wb.csv.write(res);
        res.end();
    }

    // ─── Last-month helpers ───────────────────────────────────────────────────
    private getLastMonthRange(): { from: Date; to: Date } {
        const now   = new Date();
        const from  = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const to    = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
        return { from, to };
    }

    async getOverdueLastMonth(): Promise<BrroweringProccess[]> {
        const { from, to } = this.getLastMonthRange();
        return this.borrowRepo.find({
            where: { brrow_date: Between(from, to), returned: false, return_date: LessThan(new Date()) },
            relations: ['book', 'brrower'],
        });
    }

    async getAllLastMonth(): Promise<BrroweringProccess[]> {
        const { from, to } = this.getLastMonthRange();
        return this.getReport(from, to);
    }
}
