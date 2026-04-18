import { isValidObjectId } from "mongoose";
export class BaseController {
    constructor(model) {
        this.model = model;
    }

    create=async (req, res) =>{
        try {
            const newData = await this.model.create(req.body)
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

    getAll=async (req, res)=>{
        try {
            const data = await this.model.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: data
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    getById=async (req, res)=>{
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'invalid id',
                })
            }
            const data = await this.model.findById(id);
            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'not found',
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    update=async (req, res)=>{
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'invalid id',
                })
            }
            const data = await this.model.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'not found',
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    delete=async (req, res)=>{
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'invalid id',
                })
            }
            const data = await this.model.findByIdAndDelete(id);
            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'not found',
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: {}
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }
}