import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('live_meter_status')
export class LiveMeter {
  @PrimaryColumn()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column()
  updatedAt: Date;
}
