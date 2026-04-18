import mongoose from "mongoose";

const owner=new mongoose.Schema({
    company:{
        type: String,
        trim:true,
        minlength:2,
        maxlength:50
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        unique: true,
        required:true
    }
},{timestamps:true})

export default mongoose.model("Owner",owner);