import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private readonly dataSource: DataSource) {}

  async getVehiclePerformance(vehicleId: string) {
    
    const mapping = await this.dataSource.query(
      `
      SELECT meter_id
      FROM vehicle_meter_map
      WHERE vehicle_id = $1
      `,
      [vehicleId],
    );

    if (!mapping.length) {
      throw new NotFoundException('Vehicle mapping not found');
    }

    const meterId = mapping[0].meter_id;

    
    const vehicleAgg = await this.dataSource.query(
      `
      SELECT
        COALESCE(SUM(kwh_delivered_dc), 0) AS total_dc,
        COALESCE(AVG(battery_temp), 0) AS avg_temp
      FROM vehicle_readings
      WHERE vehicle_id = $1
        AND timestamp >= NOW() - INTERVAL '24 hours'
      `,
      [vehicleId],
    );

    
    const meterAgg = await this.dataSource.query(
      `
      SELECT
        COALESCE(SUM(kwh_consumed_ac), 0) AS total_ac
      FROM meter_readings
      WHERE meter_id = $1
        AND timestamp >= NOW() - INTERVAL '24 hours'
      `,
      [meterId],
    );

    const totalDc = Number(vehicleAgg[0].total_dc);
    const avgTemp = Number(vehicleAgg[0].avg_temp);
    const totalAc = Number(meterAgg[0].total_ac);

    const efficiency = totalAc > 0 ? totalDc / totalAc : 0;

    return {
      vehicleId,
      meterId,
      last24h: {
        totalAcConsumed: totalAc,
        totalDcDelivered: totalDc,
        efficiencyRatio: efficiency,
        averageBatteryTemp: avgTemp,
      },
    };
  }
}
