import adminModel from "../models/admin.model.js";
import crypto from "../utils/Crypto.js";
import { connectDb } from "../db/index.js";
import { disconnect } from "mongoose";
import config from "../config/index.js";

(async function () {
    try {
        await connectDb();
        const heshedPassword = await crypto.encrypt(config.ADMIN.SUPPER_ADMIN_PASSWORD)
        await adminModel.create({
            username: config.ADMIN.SUPPER_ADMIN_USERNAME,
            email: config.ADMIN.SUPPER_ADMIN_EMAIL,
            heshedPassword,
            role: 'SUPERADMIN'
        })
        console.log('Supper Admin success created');
        await disconnect();
        process.exit(1);
    } catch (error) {
        console.log('Error on supper admin create', error)
    }
})();