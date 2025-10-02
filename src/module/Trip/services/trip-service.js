import * as wrapper from '@/helpers/utils/wrapper.js';
import TripRepository from '../repository/trip-repository.js';
import { BadRequestError, NotFoundError } from '@/helpers/error/index.js';

export default class TripService {
  static async create(payload) {
    try {
      const trip = await TripRepository.create(payload);
      return wrapper.data(trip);
    } catch (err) { return wrapper.error(new BadRequestError(err.message)); }
  }
  static async list(filters) {
    try { return wrapper.data(await TripRepository.list(filters)); }
    catch (err) { return wrapper.error(new BadRequestError(err.message)); }
  }
  static async getById(id) {
    try {
      const trip = await TripRepository.findById(id);
      if (!trip) return wrapper.error(new NotFoundError('Trip not found'));
      return wrapper.data(trip);
    } catch (err) { return wrapper.error(new BadRequestError(err.message)); }
  }
  static async update(id, payload) {
    try {
      const exists = await TripRepository.findById(id);
      if (!exists) return wrapper.error(new NotFoundError('Trip not found'));
      const updated = await TripRepository.update(id, payload);
      return wrapper.data(updated);
    } catch (err) { return wrapper.error(new BadRequestError(err.message)); }
  }
  static async remove(id) {
    try { const exists = await TripRepository.findById(id); if (!exists) return wrapper.error(new NotFoundError('Trip not found')); await TripRepository.delete(id); return wrapper.data({ message: 'Trip deleted' }); } catch (err) { return wrapper.error(new BadRequestError(err.message)); }
  }
  // Destinations
  static async addDestination(payload) { try { const created = await TripRepository.addDestination(payload); return wrapper.data(created); } catch (err) { return wrapper.error(new BadRequestError(err.message)); } }
  static async updateDestination(payload) { try { const { trip_id, destination_id, ...data } = payload; const updated = await TripRepository.updateDestination(trip_id, destination_id, data); return wrapper.data(updated); } catch (err) { return wrapper.error(new BadRequestError(err.message)); } }
  static async removeDestination(trip_id, destination_id) { try { await TripRepository.removeDestination(trip_id, destination_id); return wrapper.data({ message: 'Destination removed from trip' }); } catch (err) { return wrapper.error(new BadRequestError(err.message)); } }
  // Hotels
  static async addHotel(payload) { try { const created = await TripRepository.addHotel(payload); return wrapper.data(created); } catch (err) { return wrapper.error(new BadRequestError(err.message)); } }
  static async removeHotel(payload) { try { const { trip_id, hotel_id, check_in } = payload; await TripRepository.removeHotel(trip_id, hotel_id, check_in); return wrapper.data({ message: 'Hotel removed from trip' }); } catch (err) { return wrapper.error(new BadRequestError(err.message)); } }
}
