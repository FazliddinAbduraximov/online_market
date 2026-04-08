import express from "express";
import { connectDb } from "./db/index.js";
import config from "./config/index.js";
import indexRoute from "./routers/index.route.js";

const app = express();

app.use(express.json());
await connectDb()

app.use('/api',indexRoute);
app.use((req,res)=>{
    return res.status(404).json({
        statusCode:404,
        message:'Page not found'
    })
})

const PORT=config.PORT || 3001;
app.listen(PORT, ()=>console.log('Server runing on port =',PORT));