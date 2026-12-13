import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service.js';
import { ParseBukuDto } from './dto/parse-buku.dto.js';
import { AiAuthGuard } from './guards/ai-auth.guard.js';

@UseGuards(AiAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-buku')
  async parseBuku(@Body() dto: ParseBukuDto) {
    const draft = await this.aiService.parseBukuFromText(dto.text);
    return {
      message: 'Draf data buku berhasil dibuat oleh AI',
      data: draft,
    };
  }
}