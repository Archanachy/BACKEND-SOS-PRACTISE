import { User } from "../types/user.types";
import { CreateUserDTO } from "../dtos/user.dto";
import { UserRepository, IUserRepository } from "../respositories/user.respository";

let userRespository: IUserRepository = new UserRepository();




  let userRepository: UserRepository = new UserRepository();

export class UserService {


  getAllUsers(): User[] {
    return userRepository.getAllUser();
  }

  createUser(data: CreateUserDTO):CreateUserDTO {
    const newUser =  userRepository.createUser(data);

        const response :CreateUserDTO ={
            id:newUser.id,
            username:newUser.username,
            email:newUser.email ?? 'N/A',
            name:newUser.name,
            age:newUser.age
            
            
        };
        return response;
    }
  getUserById(id: string): User | undefined {
    return userRepository.getUserById(id);
  }

  updateUser(id: string, updatedData: Partial<User>): User | undefined {
    return userRepository.updateUser(id, updatedData);
  }

  deleteUser(id: string): boolean {
    return userRepository.deleteUser(id);
  }

  checkUserExists(username: string, email: string): string | null {
  const allUsers =userRepository.getAllUser();

  if (allUsers.some(u => u.email === email)) {
    return "Email already exists";
  }

  if (allUsers.some(u => u.username === username)) {
    return "Username already exists";
  }

  return null;
}

}