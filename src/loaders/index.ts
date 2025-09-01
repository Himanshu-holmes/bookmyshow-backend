import type { Application } from "express";
import initDB from "./db";
import expressLoader from "./express";

export default async(app: Application)=>{
    await initDB();
    await expressLoader(app );
}