import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field()
  userId: string;
  @Field()
  userName: string;
  @Field()
  password: string;
  @Field(() => Int)
  age: number;
  @Field(() => Boolean, { nullable: true })
  isSubscribed?: boolean;
}
