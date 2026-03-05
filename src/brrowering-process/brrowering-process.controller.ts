import { Body, Controller, Get, Param, Post, Put, Query, Res, UseGuards } from "@nestjs/common";
import { ApiBasicAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import type { Response } from "express";
import { Throttle } from "@nestjs/throttler";
import { BrroweringProcessService } from "./service/brrowering-process.service";
import { CheckoutDto } from "./Dto/checkout.dto";
import { BasicAuthGuard } from "../auth/basic-auth.guard";

@ApiTags('Borrowing Process')
@ApiBasicAuth()
@UseGuards(BasicAuthGuard)
@Controller('borrow')
export class BrroweringProcessController {

    constructor(private service: BrroweringProcessService) {}

    // ─── Checkout (rate-limited: 10 req / 60s) ────────────────────────────────
    @Post('checkout')
    @Throttle({ default: { limit: 10, ttl: 60000 } })
    @ApiOperation({ summary: 'Checkout a book for a borrower' })
    @ApiResponse({ status: 201, description: 'Book checked out successfully.' })
    @ApiResponse({ status: 400, description: 'Book not available.' })
    @ApiResponse({ status: 404, description: 'Book or borrower not found.' })
    checkout(@Body() dto: CheckoutDto) {
        return this.service.checkout(dto);
    }

    // ─── Return a book ────────────────────────────────────────────────────────
    @Put('return/:id')
    @ApiOperation({ summary: 'Return a borrowed book' })
    @ApiResponse({ status: 200, description: 'Book returned successfully.' })
    @ApiResponse({ status: 404, description: 'Borrow record not found.' })
    returnBook(@Param('id') id: number) {
        return this.service.returnBook(id);
    }

    // ─── Books currently borrowed by a borrower ───────────────────────────────
    @Get('current/:borrowerId')
    @ApiOperation({ summary: 'Get books a borrower currently has' })
    @ApiResponse({ status: 200, description: 'Returns active borrows.' })
    getCurrent(@Param('borrowerId') borrowerId: number) {
        return this.service.getCurrentByBorrower(borrowerId);
    }

    // ─── All borrow history for a borrower ───────────────────────────────────
    @Get('history/:borrowerId')
    @ApiOperation({ summary: 'Get full borrow history of a borrower' })
    @ApiResponse({ status: 200, description: 'Returns all borrow records for this borrower.' })
    getHistory(@Param('borrowerId') borrowerId: number) {
        return this.service.getAllByBorrower(borrowerId);
    }

    // ─── Overdue borrows ──────────────────────────────────────────────────────
    @Get('overdue')
    @ApiOperation({ summary: 'List all overdue borrows' })
    @ApiResponse({ status: 200, description: 'Returns borrows past their due date.' })
    getOverdue() {
        return this.service.getOverdue();
    }

    // ─── Analytical report (rate-limited: 10 req / 60s) ──────────────────────
    @Get('report')
    @Throttle({ default: { limit: 10, ttl: 60000 } })
    @ApiOperation({ summary: 'Borrowing report for a date range' })
    @ApiQuery({ name: 'from', required: true, description: 'Start date (YYYY-MM-DD)' })
    @ApiQuery({ name: 'to',   required: true, description: 'End date (YYYY-MM-DD)'   })
    @ApiQuery({ name: 'format', required: false, enum: ['json', 'csv', 'xlsx'], description: 'Export format' })
    async getReport(
        @Query('from') from: string,
        @Query('to')   to: string,
        @Query('format') format: 'json' | 'csv' | 'xlsx' = 'json',
        @Res({ passthrough: false }) res: Response,
    ) {
        const data = await this.service.getReport(new Date(from), new Date(to));
        if (format === 'xlsx') return this.service.exportXlsx(data, res, 'borrow-report');
        if (format === 'csv')  return this.service.exportCsv(data, res, 'borrow-report');
        return res.json(data);
    }

    // ─── Export overdue borrows of last month ─────────────────────────────────
    @Get('export/overdue-last-month')
    @ApiOperation({ summary: 'Export overdue borrows from last month' })
    @ApiQuery({ name: 'format', required: false, enum: ['csv', 'xlsx'] })
    async exportOverdueLastMonth(
        @Query('format') format: 'csv' | 'xlsx' = 'xlsx',
        @Res({ passthrough: false }) res: Response,
    ) {
        const data = await this.service.getOverdueLastMonth();
        if (format === 'csv') return this.service.exportCsv(data, res, 'overdue-last-month');
        return this.service.exportXlsx(data, res, 'overdue-last-month');
    }

    // ─── Export all borrows of last month ────────────────────────────────────
    @Get('export/all-last-month')
    @ApiOperation({ summary: 'Export all borrow records from last month' })
    @ApiQuery({ name: 'format', required: false, enum: ['csv', 'xlsx'] })
    async exportAllLastMonth(
        @Query('format') format: 'csv' | 'xlsx' = 'xlsx',
        @Res({ passthrough: false }) res: Response,
    ) {
        const data = await this.service.getAllLastMonth();
        if (format === 'csv') return this.service.exportCsv(data, res, 'borrows-last-month');
        return this.service.exportXlsx(data, res, 'borrows-last-month');
    }
}
