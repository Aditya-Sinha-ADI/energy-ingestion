import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { databaseConfig } from './config/database.config';
import { VehicleReading } from './database/entities/vehicle-reading.entity';
import { MeterReading } from './database/entities/meter-reading.entity';
import { VehicleStatus } from './database/entities/vehicle-status.entity';
import { MeterStatus } from './database/entities/meter-status.entity';
import { VehicleMeterMap } from './database/entities/vehicle-meter-map.entity';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';


@Module({
  imports: [
     ConfigModule.forRoot({
      isGlobal: true,
    }),

     TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    IngestionModule,
    AnalyticsModule,
    TypeOrmModule.forFeature([
      VehicleReading,
      MeterReading,
      VehicleStatus,
      MeterStatus,
      VehicleMeterMap,
    ]),
  ],
})
export class AppModule {}
