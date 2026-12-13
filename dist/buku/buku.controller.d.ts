import { BukuService } from './buku.service.js';
import { CreateBukuDto } from './dto/create-buku.dto.js';
import { UpdateBukuDto } from './dto/update-buku.dto.js';
export declare class BukuController {
    private readonly bukuService;
    constructor(bukuService: BukuService);
    create(dto: CreateBukuDto): import("@prisma/client").Prisma.Prisma__BukuClient<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(search?: string): import("@prisma/client").Prisma.PrismaPromise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getStats(): Promise<{
        total: number;
        totalPenulis: number;
    }>;
    findOne(id: string): Promise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateBukuDto): Promise<{
        judul: string;
        penulis: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
}
