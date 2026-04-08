import adminModel from "../models/admin.model.js";
import crypto from "../utils/Crypto.js";
import { connectDb } from "../db/index.js";
import { disconnect } from "mongoose";
import config from "../config/index.js";

(async function () {
    try {
        await connectDb();
        const heshedPassword = await crypto.encrypt(config.SUPPERADMIN_PASSWORD)
        await adminModel.create({
            username: config.SUPPERADMIN_USERNAME,
            email: config.SUPPERADMIN_EMAIL,
            heshedPassword,
            role: 'SUPERADMIN'
        })
        console.log(heshedPassword);
        console.log('Supper Admin success created');
        await disconnect();
        process.exit(1);
    } catch (error) {
        console.log('Error on supper admin create', error)
    }
})();