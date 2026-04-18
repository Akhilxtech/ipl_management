import ApiResponse from "../../../common/utils/api.response.utils.js";
import * as ownerService from "../service/owner.service.js"

const setCompany=async(req,res,next)=>{
    try {
        const owner=await ownerService.setCompany(req.user.id, req.body.company);
        ApiResponse.created(res,"company name set successfully",owner);
    } catch (error) {
        next(error);
    }
}

const allOwners=async(req,res,next)=>{
    try {
        const owners=await ownerService.getAllOwners();
        ApiResponse.ok(res, "All owners fetched successfully",owners);
    } catch (error) {
        console.log("error fetching owner details");
        
        next(error);
    }
}

const ownerById=async(req,res,next)=>{
   try {
     const owner=await ownerService.getOwnerById(req.params.id);
     ApiResponse.ok(res,"owner fetched successfully",owner);
   } catch (error) {
        console.log("error fetching owner by id");
        next(error);
        
   }
}
const deleteOwner=async(req,res,next)=>{
    try {
        await ownerService.deleteOwner(req.user.id);
        ApiResponse.noContent(res);
    } catch (error) {
        next(error);
        
    }

}

const deleteByID=async(req,res,next)=>{
    try {
        await ownerService.deleteOwner(req.params.id);
        ApiResponse.noContent(res);
    } catch (error) {
        next(error);
        
    }
}
export {
    allOwners,
    setCompany,
    ownerById,
    deleteOwner,
    deleteByID
}