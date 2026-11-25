var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
let BukuService = class BukuService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(search) {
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
    async findOne(id) {
        const buku = await this.prisma.buku.findUnique({ where: { id } });
        if (!buku) {
            throw new NotFoundException(`Buku ${id} tidak ditemukan`);
        }
        return buku;
    }
    create(dto) {
        return this.prisma.buku.create({
            data: { judul: dto.judul, penulis: dto.penulis },
        });
    }
    async update(id, dto) {
        try {
            return await this.prisma.buku.update({
                where: { id },
                data: { judul: dto.judul, penulis: dto.penulis },
            });
        }
        catch (error) {
            this.handleNotFound(error, id);
        }
    }
    async remove(id) {
        try {
            await this.prisma.buku.delete({ where: { id } });
        }
        catch (error) {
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
    handleNotFound(error, id) {
        if (error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025') {
            throw new NotFoundException(`Buku ${id} tidak ditemukan`);
        }
        throw error;
    }
};
BukuService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BukuService);
export { BukuService };
//# sourceMappingURL=buku.service.js.map