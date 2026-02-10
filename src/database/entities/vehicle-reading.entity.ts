import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
} from 'typeorm';

@Entity({ name: 'vehicle_readings' })
@Index('idx_vehicle_time', ['vehicleId', 'timestamp'])
export class VehicleReading {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ name: 'vehicle_id', length: 50 })
  vehicleId: string;

  @Column({ type: 'numeric', precision: 5, scale: 2, nullable: true })
  soc: number;

  @Column({
    name: 'kwh_delivered_dc',
    type: 'numeric',
    precision: 10,
    scale: 3,
    nullable: true,
  })
  kwhDeliveredDc: number;

  @Column({
    name: 'battery_temp',
    type: 'numeric',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  batteryTemp: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
