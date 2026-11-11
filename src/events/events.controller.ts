import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  HttpCode,
  ConflictException,
  ParseIntPipe,
} from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { EventsService } from './events.service.js';

@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Post(':id/bookings')
  // @HttpCode(200) - 1. The status code for success of a post request should be 201
  book(@Param('id', ParseIntPipe) id: number, @Body() body: CreateBookingDto) {
    // 3. You should use ParseIntPipe to convert from string to int
    // 4. request body should have DTO data type for validation purpose
    const booking = this.events.createBooking(id, body);
    // 5. You should move all business logic code to a separate file, which refer to the service so
    // it can be easier to test / can be reused.
    return booking;
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    this.events.findOne(id);
  }
}
