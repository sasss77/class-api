import { Router } from "express";
import { AdminUserController } from "../../controllers/admin/user.controller";
import { authorizedMiddleware, adminMiddleware } from "../../mddlewares/authorized.middleware";

const adminUserRouter = Router();
const adminUserController = new AdminUserController();

adminUserRouter.post("/create",
    authorizedMiddleware,
    adminMiddleware,
    adminUserController.createUser);

// rest of the admin user routes

export default adminUserRouter;