import { Request, Response } from "express";
import { User } from "../types/user.types";
import { CreateUserDTO } from "../dtos/user.dto";
import { UserService } from "../services/user.service";


const userService = new UserService();

export class UserController {

  //  GET all users
  getAllUsers = (req: Request, res: Response) => {
    const users: User[] = userService.getAllUsers();
    return res.json(users);
  };

  //  GET user by ID
  getUserByID = (req: Request, res: Response) => {
    const id = req.params.id;
    const user = userService.getUserById(id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
  };

  //  CREATE user
  createNewUser = (req: Request, res: Response) => {
    const { id,username, email, name, age } = req.body;

    if (!username || !email || !name) {
      return res.status(400).json({
        error: "Username, email, and name are required",
      });
    }

    const validationError = userService.checkUserExists(username, email);
    if (validationError) {
      return res.status(409).json({ error: validationError });
    }

    const newUserDTO: CreateUserDTO = { id,username, email, name, age };

    const createdUser = userService.createUser(newUserDTO);

    return res.status(201).json(createdUser);
  };

  //  UPDATE user
  updateUser = (req: Request, res: Response) => {
    const id = req.params.id;
    const { username, email, name, age } = req.body;

    const updatedData = { username, email, name, age };

    const result = userService.updateUser(id, updatedData);

    if (!result) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(result);
  };

  //  DELETE user
  deleteUser = (req: Request, res: Response) => {
    const id = req.params.id;

    const deleted = userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(204).send();
  };
}