import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'meter_status' })
export class MeterStatus {
  @PrimaryColumn({ name: 'meter_id', length: 50 })
  meterId: string;

  @Column({
    name: 'last_kwh_consumed_ac',
    type: 'numeric',
    precision: 10,
    scale: 3,
    nullable: true,
  })
  lastKwhConsumedAc: number;

  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    nullable: true,
  })
  voltage: number;

  @Column({ name: 'last_updated_at', type: 'timestamptz' })
  lastUpdatedAt: Date;
}
