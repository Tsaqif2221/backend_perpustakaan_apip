import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';

@Injectable()
export class BukuService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(search?: string) {
    return this.prisma.buku.findMany({
      where: search
        ? {
            OR: [
              { judul: { contains: search, mode: 'insensitive' } },
              { penulis: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const buku = await this.prisma.buku.findUnique({ where: { id } });
    if (!buku) {
      throw new NotFoundException(`Buku ${id} tidak ditemukan`);
    }
    return buku;
  }

  create(dto: CreateBukuDto) {
    return this.prisma.buku.create({
      data: { judul: dto.judul, penulis: dto.penulis },
    });
  }

  async update(id: string, dto: UpdateBukuDto) {
    try {
      return await this.prisma.buku.update({
        where: { id },
        data: { judul: dto.judul, penulis: dto.penulis },
      });
    } catch (error) {
      this.handleNotFound(error, id);
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.buku.delete({ where: { id } });
    } catch (error) {
      this.handleNotFound(error, id);
    }
  }

  async getStats() {
    const [total, daftarPenulis] = await this.prisma.$transaction([
      this.prisma.buku.count(),
      this.prisma.buku.findMany({
        distinct: ['penulis'],
        select: { penulis: true },
      }),
    ]);
    return { total, totalPenulis: daftarPenulis.length };
  }

  private handleNotFound(error: unknown, id: string): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new NotFoundException(`Buku ${id} tidak ditemukan`);
    }
    throw error;
  }
}