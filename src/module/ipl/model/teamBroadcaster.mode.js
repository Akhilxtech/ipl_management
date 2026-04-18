import mongoose from "mongoose";

const teamBroadcaster=new mongoose.Schema({
    teamId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true,
    },
    broadcasterId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Broadcaster",
        required: true,
    }
},{timestamps:true})

teamBroadcaster.index(
    {   // 1 means ascending order main index kro, -1 means des order
        teamId:1,
        broadcasterId:1,
    },
    {unique: true,} // no duplicates allowed
)
export default mongoose.model("TeamBroadcaster", teamBroadcaster);