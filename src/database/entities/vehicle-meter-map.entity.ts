import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'vehicle_meter_map' })
export class VehicleMeterMap {
  @PrimaryColumn({ name: 'vehicle_id', length: 50 })
  vehicleId: string;

  @Column({ name: 'meter_id', length: 50 })
  meterId: string;
}

