import { Router } from "express";
import adminRoute from "./admin.route.js";

const router =Router()

export default router
    .use('/admin',adminRoute)