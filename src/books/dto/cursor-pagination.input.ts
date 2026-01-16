import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CursorPaginationInput {
  @Field(() => String, { nullable: true })
  cursor?: string;

  @Field(() => Int, { defaultValue: 10 })
  limit: number;

  @Field(() => String, { defaultValue: 'desc' })
  sortOrder: 'asc' | 'desc';
}
