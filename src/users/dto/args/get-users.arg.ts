import { ArgsType, Field } from '@nestjs/graphql';
import { ArrayNotEmpty, IsArray } from 'class-validator';

@ArgsType()
export class GetUsersArgs {
  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  userIds: string[];
}
