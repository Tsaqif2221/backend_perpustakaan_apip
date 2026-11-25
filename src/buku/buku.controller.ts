import {Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query} from '@nestjs/common';
import { BukuService } from './buku.service.js';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';

@Controller('buku')
export class BukuController {
  constructor(private readonly bukuService: BukuService) {}

  @Post()
  create(@Body() dto: CreateBukuDto) {
    return this.bukuService.create(dto);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.bukuService.findAll(search);
  }

  @Get('stats')
  getStats() {
    return this.bukuService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bukuService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBukuDto) {
    return this.bukuService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.bukuService.remove(id);
  }
}