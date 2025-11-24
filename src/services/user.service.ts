import {
  IUserRepository,
  UserRepository,
} from "../repositories/user.repository";
import { User } from "../types/user.type";
import { CreateUserDTO } from "../dtos/user.dto";
import { Response } from "express";

const userRepository: IUserRepository = new UserRepository();

export class UserService {
  getUsers = (res: Response) => {
    const users = userRepository.getAllUsers().map((u) => ({
      ...u,
      name: u.name.toUpperCase(),
    }));

    return res.status(200).json(users);
  };

  getUserById = (id: string, res: Response) => {
    const user = userRepository.getUserById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  };

  createUser = (userData: CreateUserDTO, res: Response) => {
    const existingUserUserById = userRepository.getUserById(userData.id);
    if (existingUserUserById) {
      return res.status(409).json({ message: "User ID already exists" });
    }

    const existsUserByUsername = userRepository
      .getAllUsers()
      .find((u) => u.username === userData.username);
    if (existsUserByUsername) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const existingUserByEmail = userRepository
      .getAllUsers()
      .find((u) => u.email === userData.email);
    if (existingUserByEmail) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const createdUser = userRepository.createUser(userData);
    return res.status(201).json(createdUser);
  };

  updateUserById = (id: string, updatedData: Partial<User>, res: Response) => {
    const existingUser = userRepository.getUserById(id);

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (updatedData.username) {
      const existsUserByUsername = userRepository
        .getAllUsers()
        .find((u) => u.username === updatedData.username && u.id !== id);

      if (existsUserByUsername) {
        return res.status(409).json({ message: "Username already exists" });
      }
    }

    if (updatedData.email) {
      const existsUserByEmail = userRepository
        .getAllUsers()
        .find((u) => u.email === updatedData.email && u.id !== id);

      if (existsUserByEmail) {
        return res.status(409).json({ message: "Email already exists" });
      }
    }

    const updatedUser = userRepository.updateUserById(id, updatedData);
    return res.status(200).json(updatedUser);
  };

  deleteUserById = (id: string, res: Response) => {
    const existingUser = userRepository.getUserById(id);

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const deleted = userRepository.deleteUserById(id);
    return res.status(200).json(deleted);
  };
}
