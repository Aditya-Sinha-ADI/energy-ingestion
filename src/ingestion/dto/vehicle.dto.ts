import { IsNumber, IsString, IsDateString } from 'class-validator';

export class VehicleIngestionDto {
  type: 'vehicle';

  @IsString()
  vehicleId: string;

  @IsNumber()
  soc: number;

  @IsNumber()
  kwhDeliveredDc: number;

  @IsNumber()
  batteryTemp: number;

  @IsDateString()
  timestamp: string;
}
