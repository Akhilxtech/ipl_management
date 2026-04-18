import mongoose from "mongoose";

const teamSponsor=new mongoose.Schema({
    teamId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true,
    },
    sponsorId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sponsor",
        required: true,
    }
},{timestamps:true})

teamSponsor.index(
    {   // 1 means ascending order main index kro, -1 means des order
        teamId:1,
        sponsorId:1,
    },
    {unique: true,} // no duplicates allowed
)

export default mongoose.model("TeamSponsor", teamSponsor);