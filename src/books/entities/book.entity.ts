import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Review } from 'src/review/entities/review.entity';

@ObjectType()
export class Book {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  author: string;

  @Field(() => String, { nullable: true })
  summary?: string;

  @Field(() => Date)
  publishedAt: Date;

  @Field(() => Review)
  Reviews: Review[];
}
