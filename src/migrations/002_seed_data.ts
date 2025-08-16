import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MigrationBuilder } from 'node-pg-migrate';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 

export async function up(pgm: MigrationBuilder): Promise<void> {
    const sqlPath = path.join(__dirname, 'sql', '002_seed_data.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');
    await pgm.db.query(sql);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    const sqlPath = path.join(__dirname, 'sql', '002_drop_seed_data.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');
    await pgm.db.query(sql);
}