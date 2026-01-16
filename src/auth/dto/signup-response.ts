import { Field, ObjectType } from '@nestjs/graphql';
import { User } from 'src/users/entities/user.entity';

@ObjectType()
export class SignUpResponse {
  @Field()
  accessToken: string;

  @Field(() => User)
  user: User;

  @Field(() => Boolean)
  success: boolean;
}
