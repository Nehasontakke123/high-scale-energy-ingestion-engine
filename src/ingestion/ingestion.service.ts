import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleTelemetryHistory } from '../entities/vehicle-history.entity';
import { MeterTelemetryHistory } from '../entities/meter-history.entity';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(VehicleTelemetryHistory)
    private readonly vehicleRepo: Repository<VehicleTelemetryHistory>,

    @InjectRepository(MeterTelemetryHistory)
    private readonly meterRepo: Repository<MeterTelemetryHistory>,
  ) {}

  // ✅ VEHICLE INGEST (safe timestamp)
  async ingestVehicle(data: any) {
    const record = this.vehicleRepo.create({
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
      timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
    });

    await this.vehicleRepo.save(record);
    return { message: 'Vehicle telemetry ingested successfully' };
  }

  // ✅ METER INGEST (FIXED 🔥)
  async ingestMeter(data: any) {
    const record = this.meterRepo.create({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
    });

    await this.meterRepo.save(record);
    return { message: 'Meter telemetry ingested successfully' };
  }
}
