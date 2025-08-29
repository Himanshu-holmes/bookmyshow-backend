import { type ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const shorthands: ColumnDefinitions | undefined = undefined;



export async function up(pgm: MigrationBuilder): Promise<void> {
    const sqlPath = path.join(__dirname, "sql","001_init_schema.sql")
    const sql = fs.readFileSync(sqlPath, "utf-8")
    await pgm.db.query(sql)
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    const sqlPath = path.join(__dirname, "sql","001_init_schema.sql")
    const sql = fs.readFileSync(sqlPath, "utf-8")
    await pgm.db.query(sql)
}
