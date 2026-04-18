import mongoose, { mongo } from "mongoose";

const players=new mongoose.Schema({
    name:{
        type:String,
        required:[true, "player name is required"],
        trim:true,
        minlength:2,
        maxlength:50
    },
    role:{
        type: String,
        enum:["batsman","bowler", "wicket-keeper","All-rounder"],
        required:[true, "please define player role"],
        trin:true,
    },
    teamId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Team",
        required:[true, "team is required"]
    }
},{timestamps:true})

export default mongoose.model("Player",players)