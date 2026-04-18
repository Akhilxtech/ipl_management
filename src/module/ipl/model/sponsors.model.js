import mongoose from "mongoose";

const sponsors= new mongoose.Schema({
    name:{
        type: String,
        required: [true, "sponsor name is required"],
        trim: true,
        minlength:2,
        maxlength:50
    },
},{timestamps:true})

export default mongoose.model("Sponsor",sponsors);