import { config } from "dotenv";

config();


export default {
    PORT: Number(process.env.PORT),
    MONGO_URI: String(process.env.MONGO_URI),
    SUPPERADMIN_USERNAME: String(process.env.SUPPERADMIN_USERNAME),
    SUPPERADMIN_PASSWORD:String(process.env.SUPPERADMIN_PASSWORD),
    SUPPERADMIN_EMAIL:String(process.env.SUPPERADMIN_EMAIL)
}