import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateReviewInput {
  @Field()
  content: string;

  @Field(() => Int)
  rating: number;

  @Field()
  userId: string;

  @Field()
  bookId: string;
}
