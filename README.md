High-Scale Energy Ingestion Engine

Overview

This service ingests telemetry data from Smart Meters (AC from grid) and EVs (DC delivered to battery), stores it efficiently, and provides 24-hour performance analytics.

Each device sends data every minute. With ~10,000 devices and two streams, the system handles ~14.4 million records per day.
The design focuses on high write throughput, efficient time-series storage, and fast analytics.

Scale
10,000 devices
× 2 streams
× 1 event per minute
≈ 20,000 events/min
≈ 333 writes/sec
≈ 14.4M records/day

Architecture

The system separates operational (hot) data from historical (cold) data.
Cold (Historical)



Tables:

vehicle_readings
meter_readings



Characteristics:

Append-only (INSERT only)
Stores all telemetry
Indexed by (device_id, timestamp)
Optimized for time-range analytics
Hot (Operational)



Tables:

vehicle_status
meter_status


Characteristics:

One row per device
Updated using UPSERT
Provides fast access to latest state
Avoids scanning large history tables



Data Correlation

A vehicle_meter_map table links each vehicle to its meter.
Assumption: one vehicle is connected to one meter.



Ingestion

POST /v1/ingest

Polymorphic payload:

Vehicle

{
  "type": "vehicle",
  "vehicleId": "V1",
  "soc": 70,
  "kwhDeliveredDc": 8.5,
  "batteryTemp": 35,
  "timestamp": "..."
}


Meter

{
  "type": "meter",
  "meterId": "M1",
  "kwhConsumedAc": 10.2,
  "voltage": 230,
  "timestamp": "..."
}


Processing (transaction):

INSERT into history
UPSERT latest status



Analytics

GET /v1/analytics/performance/:vehicleId

Returns last 24 hours:
Total AC consumed
Total DC delivered
Efficiency (DC / AC)
Average battery temperature

Query pattern:

WHERE device_id = ?
AND timestamp >= NOW() - INTERVAL '24 hours'
Composite indexes ensure index range scans (no full table scans).



Running Locally

Environment Configuration
Create a .env file in the project root:

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=aditya
DB_NAME=energy
PORT=3000

Start database:
docker-compose up -d

Install dependencies:
npm install

Run service:
npm run start:dev

Server:
http://localhost:3000

Quick Test

Insert mapping:

INSERT INTO vehicle_meter_map (vehicle_id, meter_id)
VALUES ('V1', 'M1')
ON CONFLICT DO NOTHING;


Send data → POST /v1/ingest
Fetch analytics → GET /v1/analytics/performance/V1