import mongoose from "mongoose"


const dbConnect=async ()=>{
try {
    const mongoConnect=await mongoose.connect(process.env.ME_CONFIG_MONGODB_URL)
    console.log("Database connected successfully", mongoConnect.connection.host);
} catch (error) {
    console.log("error connecting mongodb");
    
}}

export default dbConnect