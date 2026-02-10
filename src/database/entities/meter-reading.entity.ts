import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
} from 'typeorm';

@Entity({ name: 'meter_readings' })
@Index('idx_meter_time', ['meterId', 'timestamp'])
export class MeterReading {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ name: 'meter_id', length: 50 })
  meterId: string;

  @Column({
    name: 'kwh_consumed_ac',
    type: 'numeric',
    precision: 10,
    scale: 3,
    nullable: true,
  })
  kwhConsumedAc: number;

  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    nullable: true,
  })
  voltage: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
