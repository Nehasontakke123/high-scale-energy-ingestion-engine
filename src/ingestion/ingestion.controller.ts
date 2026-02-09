import { Body, Controller, Post } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private readonly service: IngestionService) {}

  @Post()
  ingest(@Body() payload: any) {
    if (payload.meterId) {
      return this.service.ingestMeter(payload);
    }
    if (payload.vehicleId) {
      return this.service.ingestVehicle(payload);
    }
    return { message: 'Invalid telemetry payload' };
  }
}
