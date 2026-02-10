import { MeterIngestionDto } from './meter.dto';
import { VehicleIngestionDto } from './vehicle.dto';

export type IngestionDto = MeterIngestionDto | VehicleIngestionDto;

