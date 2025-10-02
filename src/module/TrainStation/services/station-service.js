import * as wrapper from '@/helpers/utils/wrapper.js';
import StationRepository from '../repository/station-repository.js';
import { BadRequestError, NotFoundError, ConflictError } from '@/helpers/error/index.js';

export default class StationService {
  static async create(payload) {
    try {
      // uniqueness by name enforced in schema if unique; else manual check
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

  static async getById(id) {
    try {
      const station = await StationRepository.findById(id);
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

  // Distances
  static async createDistance(payload) {
    try {
      const { station_id, distance } = payload;
      const station = await StationRepository.findById(station_id);
      if (!station) return wrapper.error(new NotFoundError('Station not found'));

      // unique constraint (station_id, distance) handled by schema; rely on Prisma error for conflict
      const dist = await StationRepository.createDistance({ station_id, distance });
      return wrapper.data(dist);
    } catch (err) {
      if (err.code === 'P2002') {
        return wrapper.error(new ConflictError('Distance already exists for this station'));
      }
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async listDistances(station_id) {
    try {
      const station = await StationRepository.findById(station_id);
      if (!station) return wrapper.error(new NotFoundError('Station not found'));
      const dists = await StationRepository.listDistances(station_id);
      return wrapper.data(dists);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async removeDistance(distance_id) {
    try {
      const existing = await StationRepository.findDistance(null, distance_id);
      if (!existing) return wrapper.error(new NotFoundError('Distance not found'));
      await StationRepository.deleteDistance(distance_id);
      return wrapper.data({ message: 'Distance deleted' });
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async destinationsByStation(station_id) {
    try {
      const station = await StationRepository.findById(station_id);
      if (!station) return wrapper.error(new NotFoundError('Station not found'));
      const destinations = await StationRepository.destinationsByStation(station_id);
      return wrapper.data(destinations);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }
}
