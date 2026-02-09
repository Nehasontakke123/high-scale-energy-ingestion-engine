import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('meter_telemetry_history')
export class MeterTelemetryHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'meter_id' })
  meterId: string;

  @Column({ name: 'kwh_consumed_ac', type: 'float' })
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column()
  timestamp: Date;
}
