import { Router } from "express";
import adminController from "../controllers/admin.controller.js";

const router = Router();

export default router
    .post('/',adminController.createAdmin)
    .post('/signin', adminController.signIn)
    .get('/',adminController.getAll)
    .get('/:id',adminController.getById)
    .patch('/:id',adminController.update)
    .delete('/',adminController.delete)