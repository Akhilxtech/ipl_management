import express, { urlencoded } from "express";
import authRoute from "../module/ipl/routes/auth.routes.js"
import cookieParser from "cookie-parser";
import errorHandler from "../common/middleware/errorHandler.middleware.js";
import ownerRoute from "../module/ipl/routes/owner.routes.js"
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use("/api/auth/",authRoute)
app.use("/api/owner",ownerRoute);


// sabse last main rahega
app.use(errorHandler);
export default app;