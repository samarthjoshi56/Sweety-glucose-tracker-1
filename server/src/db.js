import pg from 'pg';
const {Pool}=pg;
export const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.NODE_ENV==='production'?{rejectUnauthorized:false}:false});
export const query=(sql,values)=>pool.query(sql,values);
export async function initDb(){await query(`CREATE TABLE IF NOT EXISTS users(id BIGSERIAL PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(254) UNIQUE NOT NULL,password_hash TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE TABLE IF NOT EXISTS readings(id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,value INTEGER NOT NULL CHECK(value BETWEEN 40 AND 600),slot VARCHAR(32) NOT NULL CHECK(slot IN ('morning','after_breakfast','after_lunch','after_dinner')),reading_date DATE NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),UNIQUE(user_id,reading_date,slot));
CREATE INDEX IF NOT EXISTS readings_user_date_idx ON readings(user_id,reading_date DESC);`);}
