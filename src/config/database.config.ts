import { DataSourceOptions } from 'typeorm';

export const databaseConfig: DataSourceOptions = {
  type: 'postgres',
  url:
    process.env.DATABASE_URL ||
    'postgresql://neondb_owner:npg_UQSo5G7tIsAY@ep-square-shadow-a2yjev0f-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  synchronize: true,
};

