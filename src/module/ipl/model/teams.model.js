import mongoose from "mongoose";

const teams=new mongoose.Schema({
    name:{
        type: String,
        required: [true, "team name is required"],
        trim: true,
        unique: true,
        minlength:2,
        maxlength:50
    },
    ownerId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Owner",
        required: [true, "team owner is required"]

    }
},{timeseries:true})

export default mongoose.model("Team",teams);