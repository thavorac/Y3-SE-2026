import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class EventsService {
  private events = [
    { id: 1, capacity: 30, booked: 10 },
    { id: 2, capacity: 20, booked: 15 },
  ];
  async createBooking(id: number, body: CreateBookingDto) {
    const event = await this.findOne(id);
    if (event.capacity - event.booked < body.seats) {
      // 2. return { error: 'Not enough seats' };
      throw new ConflictException('Not enough seats');
    }

    event.booked += body.seats;
    return body;
  }

  create(createEventDto: CreateEventDto) {
    return 'This action adds a new event';
  }

  findAll() {
    return `This action returns all events`;
  }

  async findOne(id: number) {
    const event = this.events.find((e) => e.id === id);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  update(id: number, updateEventDto: UpdateEventDto) {
    return `This action updates a #${id} event`;
  }

  remove(id: number) {
    return `This action removes a #${id} event`;
  }
}
