import mongoose from "mongoose";

const broadcaster=new mongoose.Schema({
    name:{
        type: String,
        required: [true, "broadcaster name is required "],
        trim: true,
        minlength: 2,
        maxlength: 50
    },
 
},{timestamps:true})

export default mongoose.model("Broadcaster", broadcaster);