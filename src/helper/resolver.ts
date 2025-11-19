import { Resolver } from '@automapper/core';
import { User } from 'src/dto/user';
import { UserDto } from 'src/dto/user.dto';

export const taxResolver: Resolver<User, UserDto, number> = {
  resolve(user): number {
    return user.taxSlab === 'A'
      ? user.bio.job.salary * 0.5
      : user.bio.job.salary * 0.3;
  },
};
export const taxResolverWithArg: Resolver<
  User,
  { percentage: number },
  number
> = {
  resolve(source, { percentage }) {
    return source.bio.job.salary * percentage;
  },
};
