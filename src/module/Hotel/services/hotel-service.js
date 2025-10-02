import * as wrapper from '@/helpers/utils/wrapper.js';
import HotelRepository from '../repository/hotel-repository.js';
import { BadRequestError, NotFoundError } from '@/helpers/error/index.js';

export default class HotelService {
  static async create(payload) {
    try {
      const hotel = await HotelRepository.create(payload);
      return wrapper.data(hotel);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async list(filters) {
    try {
      const list = await HotelRepository.list(filters);
      return wrapper.data(list);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async getById(id) {
    try {
      const hotel = await HotelRepository.findById(id);
      if (!hotel) return wrapper.error(new NotFoundError('Hotel not found'));
      return wrapper.data(hotel);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async update(id, payload) {
    try {
      const exists = await HotelRepository.findById(id);
      if (!exists) return wrapper.error(new NotFoundError('Hotel not found'));
      const updated = await HotelRepository.update(id, payload);
      return wrapper.data(updated);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async remove(id) {
    try {
      const exists = await HotelRepository.findById(id);
      if (!exists) return wrapper.error(new NotFoundError('Hotel not found'));
      await HotelRepository.delete(id);
      return wrapper.data({ message: 'Hotel deleted' });
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }
}
