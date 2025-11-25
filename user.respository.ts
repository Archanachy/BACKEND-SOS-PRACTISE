import { User } from "../types/user.types";

export const users: User[] = [
  { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: "30" },
  { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: "25" },
];

export interface IUserRepository {
  getAllUser(): User[];
  createUser(user: User): User;
  getUserById(id: string): User | undefined;
  updateUser(id: string, user: Partial<User>): User | undefined;
  deleteUser(id: string): boolean;
}

export class UserRepository implements IUserRepository {
  getAllUser(): User[] {
    return users;
  }

  createUser(user: User): User {
    users.push(user);
    return user;
  }

  getUserById(id: string): User | undefined {
    return users.find((user) => user.id === id);
  }

  updateUser(id: string, updatedData: Partial<User>): User | undefined {
    const index = users.findIndex((user) => user.id === id);


    users[index] = {
      ...users[index],
      ...updatedData
    };

    return users[index];
  }

  deleteUser(id: string): boolean {
    const index = users.findIndex((user) => user.id === id);


    users.splice(index, 1);
    return true;
  }
}