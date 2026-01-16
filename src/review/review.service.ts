import { Injectable } from '@nestjs/common';
import { CreateReviewInput } from './dto/create-review.input';

@Injectable()
export class ReviewService {
  create(createReviewInput: CreateReviewInput) {
    return 'This action adds a new review';
  }

  findAll() {
    return `This action returns all review`;
  }

  findOne(id: number) {
    return `This action returns a #${id} review`;
  }

  remove(id: number) {
    return `This action removes a #${id} review`;
  }
}
