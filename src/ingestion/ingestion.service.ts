import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { MeterIngestionDto } from './dto/meter.dto';
import { VehicleIngestionDto } from './dto/vehicle.dto';

@Injectable()
export class IngestionService {
  constructor(private readonly dataSource: DataSource) {}

  // Meter Path
  async handleMeter(dto: MeterIngestionDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();

      // Cold path
      await queryRunner.query(
        `
        INSERT INTO meter_readings 
        (meter_id, kwh_consumed_ac, voltage, timestamp)
        VALUES ($1, $2, $3, $4)
        `,
        [dto.meterId, dto.kwhConsumedAc, dto.voltage, dto.timestamp],
      );

      // Hot path
      await queryRunner.query(
        `
        INSERT INTO meter_status 
        (meter_id, last_kwh_consumed_ac, voltage, last_updated_at)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (meter_id)
        DO UPDATE SET
          last_kwh_consumed_ac = EXCLUDED.last_kwh_consumed_ac,
          voltage = EXCLUDED.voltage,
          last_updated_at = EXCLUDED.last_updated_at
        `,
        [dto.meterId, dto.kwhConsumedAc, dto.voltage, dto.timestamp],
      );

      await queryRunner.commitTransaction();

      return { status: 'ok' };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  //Vehicle Path
  async handleVehicle(dto: VehicleIngestionDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();

      // Cold path
      await queryRunner.query(
        `
        INSERT INTO vehicle_readings
        (vehicle_id, soc, kwh_delivered_dc, battery_temp, timestamp)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
          dto.vehicleId,
          dto.soc,
          dto.kwhDeliveredDc,
          dto.batteryTemp,
          dto.timestamp,
        ],
      );

      // Hot path
      await queryRunner.query(
        `
        INSERT INTO vehicle_status
        (vehicle_id, soc, last_kwh_delivered_dc, battery_temp, last_updated_at)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (vehicle_id)
        DO UPDATE SET
          soc = EXCLUDED.soc,
          last_kwh_delivered_dc = EXCLUDED.last_kwh_delivered_dc,
          battery_temp = EXCLUDED.battery_temp,
          last_updated_at = EXCLUDED.last_updated_at
        `,
        [
          dto.vehicleId,
          dto.soc,
          dto.kwhDeliveredDc,
          dto.batteryTemp,
          dto.timestamp,
        ],
      );

      await queryRunner.commitTransaction();

      return { status: 'ok' };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }
}
