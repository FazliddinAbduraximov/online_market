import adminModel from "../models/admin.model.js";
import { BaseController } from "./base.controller.js";
import crypto from "../utils/Crypto.js";


class AdminController extends BaseController {
    constructor() {
        super(adminModel);
        this.create = this.create.bind(this);
        this.getAll = this.getAll.bind(this);
        this.getById = this.getById.bind(this);
        this.update = this.update.bind(this);
        this.delete = this.delete.bind(this);
    }

    async createAdmin(req, res) {
        try {
            const { username, email, password } = req.body;
            const existsUsername = await adminModel.exists({ username });
            if (existsUsername) {
                return res.status(409).json({
                    statusCode: 409,
                    message: 'Username already exists',
                })
            }
            const existsEmail = await adminModel.exists({ email });
            if (existsEmail) {
                return res.status(409).json({
                    statusCode: 409,
                    message: 'Email already exists',
                })
            }
            const heshedPassword= await crypto.encrypt(password);
            const newData = await adminModel.create({username,email,heshedPassword})
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data:newData
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async signIn(req,res){
        try {
            const {username, password}=req.body;
            const admin = await adminModel.findOne({ username });
            if (!admin) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Username or password incorrect',
                })
            }

            const isMatchPassword = await crypto.decrypt(password, admin.heshedPassword ?? '');
            if (!isMatchPassword) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Username or password incorrect',
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data:admin
            })

        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

}

export default new AdminController();


// import { Router } from "express";
// import adminController from "../controllers/admin.controller.js";

// const router = Router();

// router.post("/", adminController.create.bind(adminController));
// router.get("/", adminController.getAll.bind(adminController));
// router.get("/:id", adminController.getById.bind(adminController));
// router.put("/:id", adminController.update.bind(adminController));
// router.delete("/:id", adminController.delete.bind(adminController));

// export default router;