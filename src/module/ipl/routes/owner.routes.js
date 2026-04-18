import { Router } from "express";
import * as controller from "../controller/owner.controller.js"
import { authenticate, authorize } from "../middleware/auth.middleware.js";
const router=Router();

router.post("/setCompany", authenticate,authorize("owner"),controller.setCompany);
router.get("/",authenticate,authorize("admin"),controller.allOwners);
router.get("/:id",authenticate, authorize("admin"),controller.ownerById);
router.delete("/deleteMe",authenticate,authorize("owner"),controller.deleteOwner);
router.delete("/delete/:id",authenticate,authorize("admin"), controller.deleteByID);

export default router;