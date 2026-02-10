import { IsNumber, IsString, IsDateString } from 'class-validator';

export class MeterIngestionDto {
  type: 'meter';

  @IsString()
  meterId: string;

  @IsNumber()
  kwhConsumedAc: number;

  @IsNumber()
  voltage: number;

  @IsDateString()
  timestamp: string;
}
