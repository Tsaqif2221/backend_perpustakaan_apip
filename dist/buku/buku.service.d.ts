import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';
export declare class BukuService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): Prisma.PrismaPromise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateBukuDto): Prisma.Prisma__BukuClient<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, Prisma.PrismaClientOptions>;
    update(id: string, dto: UpdateBukuDto): Promise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
    getStats(): Promise<{
        total: number;
        totalPenulis: number;
    }>;
    private handleNotFound;
}
