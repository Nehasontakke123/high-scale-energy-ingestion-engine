import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('vehicle_telemetry_history')
export class VehicleTelemetryHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'vehicle_id' })
  vehicleId: string;

  @Column('int')
  soc: number;

  @Column({ name: 'kwh_delivered_dc', type: 'float' })
  kwhDeliveredDc: number;

  @Column({ name: 'battery_temp', type: 'float' })
  batteryTemp: number;

  @Column()
  timestamp: Date;
}
