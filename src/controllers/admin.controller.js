import adminModel from "../models/admin.model.js";
import { BaseController } from "./base.controller.js";
import crypto from "../utils/Crypto.js";
import adminValidation from "../validation/AdminValidation.js";
import jwt from 'jsonwebtoken';

class AdminController extends BaseController {
    constructor() {
        super(adminModel);
    }
    createAdmin = async (req, res) => {
        try {
            const {error, value}=adminValidation.create(req.body);
            if(error){
                return res.status(422).json({
                    statusCode:422,
                    message:error?.details[0]?.message ?? 'error input validation'
                })
            }
            const { username, email, password } = value;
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
            const heshedPassword = await crypto.encrypt(password);
            const newData = await adminModel.create({ username, email, heshedPassword })
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newData
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }
    signIn = async (req, res) => {
        try {
            const {error, value}=adminValidation.signin(req.body);
            if(error){
                return res.status(422).json({
                    statusCode:422,
                    message:error?.details[0]?.message ?? 'error input validation'
                })
            }
            const { username, password } = value;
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
            const { heshedPassword, ...safeAdmin } = admin._doc; // bu nima uchun kerak adminni heshlangan paswordini ham qaytarib bermaskil kerak shunki buni boshqalar ham korishi mumkun
            const payload={
                id:safeAdmin.id,
                role:safeAdmin.role,
                is_active:safeAdmin.is_active
            }
            const accessToken=jwt.sign(payload,'accsessKey',{
                expiresIn:'24h'
            })
            const refreshToken=jwt.sign(payload,'refreshKey',{
                expiresIn:'30d'
            })

            res.cookie('refreshTokenAdmin',refreshToken,{
                httpOnly:true,
                secure:true,
                maxAge:30*24*60*60*1000
            })

            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: {
                    token:accessToken,
                    safeAdmin
                }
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