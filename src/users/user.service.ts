import { Injectable } from '@nestjs/common';
import { User } from './models/user';
import { CreateUserInput } from './dto/inputs/create-user.input';
import { v4 as uuid } from 'uuid';
import { UpdateUserInput } from './dto/inputs/update-user.input';
import { GetUserArgs } from './dto/args/get-user.arg';
import { GetUsersArgs } from './dto/args/get-users.arg';
import { DeleteUserInput } from './dto/inputs/delet-user.input';

@Injectable()
export class UserService {
  private users: User[] = [{
    userId:'1',
    age:21,
    password:"Dev@123",
    userName:"man"
  }];

  public createUser(createUser: CreateUserInput): User {
    const newUser: User = {
      userId: uuid(),
      ...createUser,
    };
    this.users.push(newUser);
    return newUser;
  }

  public updateUser(updateUser: UpdateUserInput): User | undefined {
    const user = this.users.find((user) => user.userId === updateUser.userId);
    if (!user) {
      return undefined;
    }
    Object.assign(user, updateUser);
    return user;
  }

  public getUser(getUser: GetUserArgs): User | undefined {
    return this.users.find((user) => user.userId === getUser.userId);
  }

  public getUserByName(userName: string): User | undefined {
    return this.users.find((user) => user.userName === userName);
  }

  public getAllUsers(getUsers: GetUsersArgs): User[] {
    return getUsers.userIds
      .map((id) => this.getUser({ userId: id }))
      .filter((user) => user !== undefined);
  }

  public deleteUser(deleteUser: DeleteUserInput): User | undefined {
    const userIndex = this.users.findIndex(
      (user) => user.userId === deleteUser.userId,
    );
    if (userIndex === -1) {
      return undefined;
    }
    const [deletedUser] = this.users.splice(userIndex, 1);
    return deletedUser;
  }
}
