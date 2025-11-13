import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from './models/user';
import { UserService } from './user.service';
import { GetUserArgs } from './dto/args/get-user.arg';
import { GetUsersArgs } from './dto/args/get-users.arg';
import { CreateUserInput } from './dto/inputs/create-user.input';
import { UpdateUserInput } from './dto/inputs/update-user.input';
import { DeleteUserInput } from './dto/inputs/delet-user.input';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User, { name: 'user', nullable: true })
  getUser(@Args() getUserArgs: GetUserArgs): User | undefined {
    return this.userService.getUser(getUserArgs);
  }

  @Query(() => [User], { name: 'users', nullable: 'items' })
  getUsers(@Args() getUsersArgs: GetUsersArgs): User[] {
    return this.userService.getAllUsers(getUsersArgs);
  }

  @Mutation(() => User)
  createUser(@Args('createUserInputs') createUserInputs: CreateUserInput): User {
    return this.userService.createUser(createUserInputs);
  }

  @Mutation(() => User)
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput): User | undefined {
    return this.userService.updateUser(updateUserInput);
  }

  @Mutation(() => User)
  deleteUser(@Args('deleteUserInput') deleteUserInput: DeleteUserInput): User | undefined {
    return this.userService.deleteUser(deleteUserInput);
  }
}
