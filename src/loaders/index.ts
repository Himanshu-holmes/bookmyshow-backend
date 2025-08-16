import type { Application } from "express";
import initDB from "./db.js";
import expressLoader from "./express.js";

export default async(app: Application)=>{
    await initDB();
    await expressLoader(app );
}