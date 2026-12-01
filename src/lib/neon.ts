import 'server-only';
import { Pool } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

export const pool = new Pool({ connectionString });
