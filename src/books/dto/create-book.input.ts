import { InputType, Int, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreateBookInput {
  @Field()
  title: string;

  @Field(() => String)
  author: string;

  @Field(() => String, { nullable: true })
  summary?: string;

  @Field(() => Date)
  publishedAt: Date;
}
