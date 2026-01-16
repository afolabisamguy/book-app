import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Review } from 'src/review/entities/review.entity';

@ObjectType()
export class User {
  @Field(() => ID, { description: 'Example field (placeholder)' })
  id: string;

  @Field(() => String)
  username: string;

  @Field(() => String)
  email: string;

  @Field(() => String)
  firstName: string;

  @Field(() => String)
  lastName: string;

  @Field(() => String)
  password: string;

  @Field(() => String, { nullable: true })
  bio?: string;

  @Field(() => [Review], { description: 'List of reviews by the user' })
  Reviews: Review[];
}
