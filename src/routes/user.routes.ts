import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const userController = new UserController();
const router: Router = Router();

router.post("/", userController.createUser);

router.get("/", userController.getUsers);

router.get("/:id", userController.getUserById);

router.put("/:id", userController.updateUser);

router.delete("/:id", userController.deleteUser);

export default router;
