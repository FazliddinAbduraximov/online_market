import { isValidObjectId } from "mongoose";
export class BaseController {
    constructor(model) {
        this.model = model;
    }

    async create(req, res) {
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

    async getAll(req, res) {
        try {
            const datas = await this.model.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: datas
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async getById(req, res) {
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

    async update(req, res) {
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

    async delete(req, res) {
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





///// Togri kod

// import { isValidObjectId } from "mongoose";

// export class BaseController {
//     constructor(model) {
//         this.model = model;
//     }

//     async checkById(id) {
//         if (!isValidObjectId(id)) {
//             const error = new Error("invalid id");
//             error.status = 400;
//             throw error;
//         }

//         const data = await this.model.findById(id);

//         if (!data) {
//             const error = new Error("not found");
//             error.status = 404;
//             throw error;
//         }

//         return data;
//     }

//     async create(req, res) {
//         try {
//             const newData = await this.model.create(req.body);

//             return res.status(201).json({
//                 statusCode: 201,
//                 message: "Success",
//                 data: newData
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async getAll(req, res) {
//         try {
//             const datas = await this.model.find();

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data: datas
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async getById(req, res) {
//         try {
//             const data = await this.checkById(req.params.id);

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async update(req, res) {
//         try {
//             const id = req.params.id;
//             await this.checkById(id);
//             const data = await this.model.findByIdAndUpdate(
//                 id,
//                 req.body,
//                 { new: true }
//             );

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async delete(req, res) {
//         try {
//             const id = req.params.id;

//             await this.checkById(id);

//             await this.model.findByIdAndDelete(id);

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data: {}
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }
// }


// import { isValidObjectId } from "mongoose";

// export class BaseController {
//     constructor(model) {
//         this.model = model;
//     }

//     async checkById(id) {
//         if (!isValidObjectId(id)) {
//             const error = new Error("invalid id");
//             error.status = 400;
//             throw error;
//         }

//         const data = await this.model.findById(id);

//         if (!data) {
//             const error = new Error("not found");
//             error.status = 404;
//             throw error;
//         }

//         return data;
//     }

//     async create(req, res) {
//         try {
//             const newData = await this.model.create(req.body);

//             return res.status(201).json({
//                 statusCode: 201,
//                 message: "Success",
//                 data: newData
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async getAll(req, res) {
//         try {
//             const datas = await this.model.find();

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data: datas
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async getById(req, res) {
//         try {
//             const data = await this.checkById(req.params.id);

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async update(req, res) {
//         try {
//             const id = req.params.id;

//             await this.checkById(id);

//             const data = await this.model.findByIdAndUpdate(
//                 id,
//                 req.body,
//                 { new: true }
//             );

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }

//     async delete(req, res) {
//         try {
//             const id = req.params.id;

//             await this.checkById(id);

//             await this.model.findByIdAndDelete(id);

//             return res.status(200).json({
//                 statusCode: 200,
//                 message: "Success",
//                 data: {}
//             });
//         } catch (error) {
//             return res.status(error.status || 500).json({
//                 statusCode: error.status || 500,
//                 message: error.message || "Internal server error"
//             });
//         }
//     }
// }