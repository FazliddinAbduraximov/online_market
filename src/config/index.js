import { config } from "dotenv";
config();


export default {
    PORT: Number(process.env.PORT),
    MONGO_URI: String(process.env.MONGO_URI),
    ADMIN: {
        SUPPER_ADMIN_USERNAME: String(process.env.SUPPER_ADMIN_USERNAME),
        SUPPER_ADMIN_PASSWORD: String(process.env.SUPPER_ADMIN_PASSWORD),
        SUPPER_ADMIN_EMAIL: String(process.env.SUPPER_ADMIN_EMAIL),
    },

    TOKEN: {
        ACCESS_TOKEN_KEY: String(process.env.ACCESS_TOKEN_KEY),
        ACCESS_TOKEN_TIME: String(process.env.ACCESS_TOKEN_TIME),
        REFRESH_TOKEN_KEY: String(process.env.REFRESH_TOKEN_KEY),
        REFRESH_TOKEN_TIME: String(process.env.REFRESH_TOKEN_TIME),
    }
}