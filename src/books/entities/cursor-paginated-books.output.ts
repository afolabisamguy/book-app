import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Book } from './book.entity';

@ObjectType()
export class PageInfo {
  @Field(() => String, { nullable: true })
  startCursor?: string;

  @Field(() => String, { nullable: true })
  endCursor?: string;

  @Field(() => Boolean)
  hasNextPage: boolean;

  @Field(() => Boolean)
  hasPreviousPage: boolean;
}

@ObjectType()
export class CursorPaginatedBooks {
  @Field(() => [Book])
  edges: Book[];

  @Field(() => PageInfo)
  pageInfo: PageInfo;

  @Field(() => Int)
  totalCount: number;
}
