import Joi from "joi";

class AdminValidation {
    constructor() {
        this.passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    }
    create(data) {
        const admin = Joi.object({
            username: Joi.string().trim().required().min(2).max(30),
            email: Joi.string().trim().email().lowercase().required(),
            password: Joi.string().trim().min(8).max(100).pattern(this.passRegex).required(),
        })
        return admin.validate(data, { abortEarly: false })
    }
    update(data) {
        const admin = Joi.object({
            username: Joi.string().trim().min(2).max(30),
            email: Joi.string().trim().email().lowercase(),
            password: Joi.string().trim().min(8).max(100).pattern(this.passRegex),
        });

        return admin.validate(data, { abortEarly: false });
    }
    signin(data) {
        const admin = Joi.object({
            username: Joi.string().required(),
            password: Joi.string().required(),
        });

        return admin.validate(data, { abortEarly: false });
    }
}

export default new AdminValidation();