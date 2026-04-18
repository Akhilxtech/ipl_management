import ApiError from "../../../common/utils/api.error.utils.js";
import Owner from "../model/owner.model.js";

const setCompany=async(id,company)=>{
    const owner=await Owner.findOne({userId:id});
    console.log(id);
    if(!owner){
        throw ApiError.notFound("owner not found");
    }

    owner.company=company;
    await owner.save({validateBeforeSave:false})
    const populatedOwner=await owner.populate("userId" ,"name email");

    return populatedOwner;

}


const getAllOwners=async()=>{
    const owners=await Owner.find().populate("userId", "name email");
    return owners;

}

const getOwnerById=async(id)=>{
    const owner=await Owner.findOne({userId:id}).populate("userId", "name email");
    if(!owner){
        throw ApiError.notFound("Owner not found");
    }
    return owner;
}

const deleteOwner=async (id)=>{
    const owner=await Owner.findOneAndDelete({userId:id});
    if(!owner){
        throw ApiError.notFound("Owner not found");
    }
}
export {
    setCompany,
    getAllOwners,
    getOwnerById,
    deleteOwner
}