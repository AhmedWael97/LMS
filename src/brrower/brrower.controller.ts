import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { ApiBasicAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { BrrowerService } from "./service/brrower.service";
import { CreateBrrowerDto } from "./Dto/createBrrowerDto";
import { UpdateBrrowerDto } from "./Dto/updateBrrowerDto";
import { BasicAuthGuard } from "../auth/basic-auth.guard";

@ApiTags('Borrowers')
@ApiBasicAuth()
@UseGuards(BasicAuthGuard)
@Controller('borrower')
export class BrrowerController {

    constructor(private brrowerService: BrrowerService) {}

    @Get()
    @ApiOperation({ summary: 'List all borrowers' })
    @ApiResponse({ status: 200, description: 'Returns all borrowers.' })
    findAll() {
        return this.brrowerService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a borrower by ID' })
    @ApiResponse({ status: 200, description: 'Returns the borrower.' })
    @ApiResponse({ status: 404, description: 'Borrower not found.' })
    findOne(@Param('id') id: number) {
        return this.brrowerService.findOne(id);
    }

    @Post()
    @ApiOperation({ summary: 'Register a new borrower' })
    @ApiResponse({ status: 201, description: 'Borrower registered successfully.' })
    create(@Body() dto: CreateBrrowerDto) {
        return this.brrowerService.createBrrower(dto);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a borrower' })
    @ApiResponse({ status: 200, description: 'Borrower updated successfully.' })
    @ApiResponse({ status: 404, description: 'Borrower not found.' })
    update(@Param('id') id: number, @Body() dto: UpdateBrrowerDto) {
        return this.brrowerService.updateBrrower(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a borrower' })
    @ApiResponse({ status: 200, description: 'Borrower deleted successfully.' })
    @ApiResponse({ status: 404, description: 'Borrower not found.' })
    remove(@Param('id') id: number) {
        return this.brrowerService.deleteBrrower(id);
    }
}
