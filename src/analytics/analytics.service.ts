import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private dataSource: DataSource) {}

  async getPerformance(vehicleId: string) {
    const result = await this.dataSource.query(
      `
      SELECT
        COALESCE(m.total_ac, 0) AS total_ac,
        COALESCE(v.total_dc, 0) AS total_dc,
        v.avg_temp
      FROM
        (
          SELECT
            SUM(kwh_consumed_ac) AS total_ac
          FROM meter_telemetry_history
          WHERE timestamp >= NOW() - INTERVAL '24 HOURS'
        ) m
      CROSS JOIN
        (
          SELECT
            SUM(kwh_delivered_dc) AS total_dc,
            AVG(battery_temp) AS avg_temp
          FROM vehicle_telemetry_history
          WHERE vehicle_id = $1
            AND timestamp >= NOW() - INTERVAL '24 HOURS'
        ) v
      `,
      [vehicleId],
    );

    const ac = Number(result[0]?.total_ac || 0);
    const dc = Number(result[0]?.total_dc || 0);

    return {
      totalEnergyAC: ac,
      totalEnergyDC: dc,
      efficiencyRatio: ac > 0 ? dc / ac : 0,
      averageBatteryTemperature: result[0]?.avg_temp,
    };
  }
}
