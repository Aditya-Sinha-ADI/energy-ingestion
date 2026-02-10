import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'vehicle_status' })
export class VehicleStatus {
  @PrimaryColumn({ name: 'vehicle_id', length: 50 })
  vehicleId: string;

  @Column({ type: 'numeric', precision: 5, scale: 2, nullable: true })
  soc: number;

  @Column({
    name: 'last_kwh_delivered_dc',
    type: 'numeric',
    precision: 10,
    scale: 3,
    nullable: true,
  })
  lastKwhDeliveredDc: number;

  @Column({
    name: 'battery_temp',
    type: 'numeric',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  batteryTemp: number;

  @Column({ name: 'last_updated_at', type: 'timestamptz' })
  lastUpdatedAt: Date;
}
