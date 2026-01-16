import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Book } from 'src/books/entities/book.entity';
import { User } from 'src/users/entities/user.entity';

@ObjectType()
export class Review {
  @Field(() => ID, { description: 'Example field (placeholder)' })
  id: string;

  @Field(() => String)
  content: string;

  @Field(() => Int)
  rating: number;

  @Field(() => User)
  user: User;

  @Field(() => Book)
  book: Book;
}
