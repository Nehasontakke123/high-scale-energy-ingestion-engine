import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('live_vehicle_status')
export class LiveVehicle {
  @PrimaryColumn()
  vehicleId: string;

  @Column('int')
  soc: number;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @Column()
  updatedAt: Date;
}
