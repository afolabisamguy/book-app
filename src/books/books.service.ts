import { Injectable } from '@nestjs/common';
import { CreateBookInput } from './dto/create-book.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { PaginationInput } from './dto/pagination.input';
import { CursorPaginationInput } from './dto/cursor-pagination.input';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}
  create(createBookInput: CreateBookInput) {
    const book = this.prisma.book.create({
      data: {
        title: createBookInput.title,
        author: createBookInput.author,
        summary: createBookInput.summary,
        publishedAt: createBookInput.publishedAt,
      },
    });
    return book;
  }

  async findAll(paginationInput: PaginationInput) {
    const { page, limit } = paginationInput;
    // Calculate the number of records to skip
    const skip = (page - 1) * limit;
    const [books, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.book.count(),
    ]);
    const totalPages = Math.ceil(total / limit);

    return {
      books,
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }

  async findAllCursor(cursorPaginationInput: CursorPaginationInput) {
    const { cursor, limit, sortOrder } = cursorPaginationInput;

    // fetch one extra item to determine if there's a next page
    const books = await this.prisma.book.findMany({
      take: limit + 1,
      ...(cursor && {
        skip: 1,
        cursor: {
          id: cursor,
        },
      }),
      orderBy: {
        id: sortOrder,
      },
    });

    const hasNextPage = books.length > limit;
    const edges = hasNextPage ? books.slice(0, -1) : books;

    const totalCount = await this.prisma.book.count();

    let hasPreviousPage = false;
    if (cursor) {
      const previousBooks = await this.prisma.book.findMany({
        take: 1,
        where: {
          id: sortOrder === 'desc' ? { gt: cursor } : { lt: cursor },
        },
      });
      hasPreviousPage = previousBooks.length > 0;
    }

    return {
      edges,
      pageInfo: {
        startCursor: edges.length > 0 ? edges[0].id : null,
        endCursor: edges.length > 0 ? edges[edges.length - 1].id : null,
        hasNextPage,
        hasPreviousPage,
      },
      totalCount,
    };
  }

  findOne(id: string) {
    return this.prisma.book.findUnique({ where: { id } });
  }

  remove(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }
}
