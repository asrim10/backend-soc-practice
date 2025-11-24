import { Request, Response } from "express";
import { CreateUserDTO } from "../dtos/user.dto";
import { User } from "../types/user.type";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  createUser = (req: Request, res: Response) => {
    try {
      const validation = CreateUserDTO.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }

      const { id, username, email, name } = validation.data;

      return userService.createUser(
        {
          id,
          username,
          email,
          name,
        },
        res
      );
    } catch (err: Error | any) {
      return res
        .status(500)
        .json({ error: err.message ?? "Internal Server Error" });
    }
  };

  getUsers = (req: Request, res: Response) => {
    return userService.getUsers(res);
  };

  getUserById = (req: Request, res: Response) => {
    const userId: string = req.params.id;
    return userService.getUserById(userId, res);
  };

  updateUser = (req: Request, res: Response) => {
    try {
      const id: string = req.params.id;
      const updatedData = req.body;

      return userService.updateUserById(id, updatedData, res);
    } catch (err: Error | any) {
      return res
        .status(500)
        .json({ error: err.message ?? "Internal Server Error" });
    }
  };

  deleteUser = (req: Request, res: Response) => {
    try {
      const id: string = req.params.id;
      return userService.deleteUserById(id, res);
    } catch (err: Error | any) {
      return res
        .status(500)
        .json({ error: err.message ?? "Internal Server Error" });
    }
  };
}
