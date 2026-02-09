⚡ High-Scale Energy Ingestion Engine
📌 Overview

The High-Scale Energy Ingestion Engine is a backend system designed to ingest, store, and analyze telemetry data from Smart Meters and Electric Vehicles (EVs) at scale.

The platform is optimized for:

Write-heavy ingestion (telemetry every 60 seconds per device)

Fast analytical queries without scanning massive datasets

Energy efficiency analysis by correlating AC (grid) and DC (vehicle) energy

This project simulates a real-world fleet platform managing 10,000+ devices and processing 14.4 million+ records per day.

🎯 Core Objectives

Ingest two independent telemetry streams (Meter & Vehicle)

Store historical data efficiently for analytics

Maintain separation of hot (live) and cold (historical) data

Compute energy efficiency and vehicle performance metrics

🏗️ Architecture Overview
🔄 Telemetry Streams
1️⃣ Smart Meter (AC – Grid Side)

Represents energy drawn from the utility grid.

{
  "meterId": "MTR01",
  "kwhConsumedAc": 20.5,
  "voltage": 230,
  "timestamp": "2026-02-08T18:00:00Z"
}

2️⃣ Vehicle / Charger (DC – Vehicle Side)

Represents energy actually delivered to the vehicle battery.

{
  "vehicleId": "EV101",
  "soc": 80,
  "kwhDeliveredDc": 15.2,
  "batteryTemp": 36,
  "timestamp": "2026-02-08T18:00:00Z"
}


⚠️ In real systems, AC consumed is always higher than DC delivered due to power conversion losses.

❄️ Cold vs 🔥 Hot Data Strategy
❄️ Cold Store (Historical Telemetry)

Used for analytics, audits, and long-term reporting.

Tables

meter_telemetry_history

vehicle_telemetry_history

Characteristics

INSERT-only (append-only)

Immutable audit trail

Scales to billions of rows

Optimized for analytical queries

🔥 Hot Store (Operational / Live State)

Used for dashboards and real-time status.

Tables

live_meter_status

live_vehicle_status

Characteristics

One row per device

Stores latest voltage, SoC, temperature

Avoids scanning historical data

UPSERT strategy (planned)

🔁 Persistence Strategy
Data Type	Strategy	Reason
Historical Telemetry	INSERT	Immutable audit trail
Live Device Status	UPSERT (planned)	O(1) access for dashboards

ℹ️ Live UPSERT logic is intentionally decoupled to keep ingestion fast and scalable.

📡 Ingestion API
Endpoint
POST /v1/ingest

Behavior

Automatically detects telemetry type

Routes to meter or vehicle ingestion

Validates payload using DTOs + global ValidationPipe

✅ Meter Ingestion Example
POST http://localhost:3000/v1/ingest

{
  "meterId": "MTR01",
  "kwhConsumedAc": 20.5,
  "voltage": 230
}


Response

{
  "message": "Meter telemetry ingested successfully"
}

✅ Vehicle Ingestion Example
POST http://localhost:3000/v1/ingest

{
  "vehicleId": "EV101",
  "soc": 80,
  "kwhDeliveredDc": 15.2,
  "batteryTemp": 36
}


Response

{
  "message": "Vehicle telemetry ingested successfully"
}

📊 Analytics API
Endpoint
GET /v1/analytics/performance/:vehicleId

Description

Returns a 24-hour performance summary for a vehicle.

Metrics

Total AC energy consumed

Total DC energy delivered

Energy efficiency ratio (DC / AC)

Average battery temperature

✅ Analytics Example
GET http://localhost:3000/v1/analytics/performance/EV101

{
  "totalEnergyAC": 20.5,
  "totalEnergyDC": 15.2,
  "efficiencyRatio": 0.74,
  "averageBatteryTemperature": 36
}


🚨 A drop in efficiency indicates potential energy leakage, conversion issues, or hardware faults.

⚡ Performance Considerations

All analytical queries are time-bounded (last 24 hours)

Avoids full table scans

Ready for indexing on:

(vehicle_id, timestamp)

(timestamp)

Designed to scale to 14.4 million+ records/day

🐳 Running the Project (Docker)
Start Services
docker-compose up --build

API Base URL
http://localhost:3000

🧪 Testing with Postman

1️⃣ Meter Ingestion
POST /v1/ingest

2️⃣ Vehicle Ingestion
POST /v1/ingest

3️⃣ Analytics Verification
GET /v1/analytics/performance/EV101

🛠️ Tech Stack

NestJS (TypeScript)

PostgreSQL

TypeORM

Docker & Docker Compose

👩‍💻 Author

Neha Sontakke
Backend Developer – Node.js | NestJS

✅ Assignment Status

✔ Functional requirements implemented
✔ Scalable ingestion architecture
✔ Optimized analytics query
✔ Production-ready folder structure