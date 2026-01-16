import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  Subscription,
} from '@nestjs/graphql';
import { BooksService } from './books.service';
import { Book } from './entities/book.entity';
import { CreateBookInput } from './dto/create-book.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { PubSub } from 'graphql-subscriptions';
import { PaginatedBooks } from './entities/paginated-books.output';
import { PaginationInput } from './dto/pagination.input';
import { CursorPaginatedBooks } from './entities/cursor-paginated-books.output';
import { CursorPaginationInput } from './dto/cursor-pagination.input';

const pubSub = new PubSub();

@Resolver(() => Book)
export class BooksResolver {
  constructor(private readonly booksService: BooksService) {}

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Book)
  async createBook(@Args('createBookInput') createBookInput: CreateBookInput) {
    const book = await this.booksService.create(createBookInput);
    pubSub.publish('bookAdded', { bookAdded: book });
    return book;
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => PaginatedBooks, { name: 'books' })
  async findAll(
    @Args('pagination', { nullable: true })
    pagination: PaginationInput = { page: 1, limit: 10 },
  ) {
    return await this.booksService.findAll(pagination);
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => CursorPaginatedBooks, { name: 'booksCursor' })
  async findAllCursor(
    @Args('pagination', { nullable: true })
    pagination: CursorPaginationInput = { limit: 10, sortOrder: 'desc' },
  ) {
    return await this.booksService.findAllCursor(pagination);
  }

  @Query(() => Book, { name: 'book' })
  async findOne(@Args('id') id: string) {
    return await this.booksService.findOne(id);
  }

  @Mutation(() => Book)
  async removeBook(@Args('id') id: string) {
    return await this.booksService.remove(id);
  }

  @Subscription(() => Book)
  bookAdded() {
    return pubSub.asyncIterableIterator('bookAdded');
  }
}
