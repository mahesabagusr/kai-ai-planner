import * as wrapper from '@/helpers/utils/wrapper.js';
import StationRepository from '../repository/station-repository.js';
import { BadRequestError, NotFoundError, ConflictError } from '@/helpers/error/index.js';

export default class StationService {
  static async create(payload) {
    try {
      const station = await StationRepository.create(payload);
      return wrapper.data(station);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async list(filters) {
    try {
      const stations = await StationRepository.list(filters);
      return wrapper.data(stations);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async getById(id, city_id) {
    try {
      const station = await StationRepository.findById(id, city_id);
      if (!station) return wrapper.error(new NotFoundError('Station not found'));
      return wrapper.data(station);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async update(id, payload) {
    try {
      const exists = await StationRepository.findById(id);
      if (!exists) return wrapper.error(new NotFoundError('Station not found'));
      const updated = await StationRepository.update(id, payload);
      return wrapper.data(updated);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async remove(id) {
    try {
      const exists = await StationRepository.findById(id);
      if (!exists) return wrapper.error(new NotFoundError('Station not found'));
      await StationRepository.delete(id);
      return wrapper.data({ message: 'Station deleted' });
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async getDestinationsNearStation({ station_id, city_id }, limit = 10) {
    try {
      if (!station_id && !city_id) {
        return wrapper.error(new BadRequestError('Either station_id or city_id is required'));
      }

      if (station_id) {
        const station = await StationRepository.findById(station_id);
        if (!station) return wrapper.error(new NotFoundError('Station not found'));
      }

      const destinations = await StationRepository.getDestinationsNearStation({ station_id, city_id }, limit);
      return wrapper.data(destinations);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }
}
