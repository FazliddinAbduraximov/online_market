import { Schema, model } from "mongoose";

const adminSchema = new Schema({
    username: { type: String, trim: true, required: true, minlength: 2, maxlength: 30, unique: true },
    email: { type: String, trim: true, required: true, unique: true, lowercase: true },
    heshedPassword: { type: String, trim: true, required: true, minlength: 8, maxlength: 100 },
    is_active: { type: Boolean, default: true },
    role: { type: String, enum: ["SUPERADMIN", "ADMIN"], default: "ADMIN" },
}, { timestamps: true, versionKey: false });

const adminModel = model('Admin', adminSchema);

export default adminModel;