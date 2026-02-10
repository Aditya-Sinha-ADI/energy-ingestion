import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import * as ingestionDto from './dto/ingestion.dto';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post()
  async ingest(@Body() body: ingestionDto.IngestionDto) {
    if (!body.type) {
      throw new BadRequestException('type is required (meter | vehicle)');
    }

    if (body.type === 'meter') {
      return this.ingestionService.handleMeter(body);
    }

    if (body.type === 'vehicle') {
      return this.ingestionService.handleVehicle(body);
    }

    throw new BadRequestException('Invalid type');
  }
}
