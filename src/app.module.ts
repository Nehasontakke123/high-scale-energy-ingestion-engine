import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { IngestionController } from './ingestion/ingestion.controller';
import { IngestionService } from './ingestion/ingestion.service';

import { AnalyticsController } from './analytics/analytics.controller';
import { AnalyticsService } from './analytics/analytics.service';

import { VehicleTelemetryHistory } from './entities/vehicle-history.entity';
import { MeterTelemetryHistory } from './entities/meter-history.entity';
import { LiveVehicle } from './entities/live-vehicle.entity';
import { LiveMeter } from './entities/live-meter.entity';

@Module({
  imports: [
    // 🔌 Database connection
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres', // docker service name
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'energy_db',
      autoLoadEntities: true,
      synchronize: true, // dev only (mention in README)
    }),

    // 📦 Register entities for repositories
    TypeOrmModule.forFeature([
      VehicleTelemetryHistory,
      MeterTelemetryHistory,
      LiveVehicle,
      LiveMeter,
    ]),
  ],

  controllers: [
    IngestionController,
    AnalyticsController,
  ],

  providers: [
    IngestionService,
    AnalyticsService,
  ],
})
export class AppModule {}
