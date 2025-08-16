import { Pool } from "pg";
import config from "./index.js";

const pool = new Pool({
    host:config.db.host,
    port:config.db.port,
    user:config.db.user,
    password:config.db.password,
    database:config.db.name,
    ssl:config.db.ssl
})

export default {
    query: (query: string, values?: any[]) => pool.query(query, values),
    getClient: () => pool.connect(),
}