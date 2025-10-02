import * as wrapper from '@/helpers/utils/wrapper.js';
import CityRepository from '../repository/city-repository.js';
import { BadRequestError, NotFoundError, ConflictError } from '@/helpers/error/index.js';

export default class CityService {
  static async create(payload) {
    try {
      const { name } = payload;
      if (!name) return wrapper.error(new BadRequestError('Name is required'));

      const existing = await CityRepository.findByName(name);
      if (existing) return wrapper.error(new ConflictError('City already exists'));

      const city = await CityRepository.create({ name });
      return wrapper.data(city);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async list() {
    try {
      const cities = await CityRepository.list();
      return wrapper.data(cities);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async getById(cityId) {
    try {
      const city = await CityRepository.findById(cityId);
      if (!city) return wrapper.error(new NotFoundError('City not found'));
      return wrapper.data(city);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async update(cityId, payload) {
    try {
      const city = await CityRepository.findById(cityId);
      if (!city) return wrapper.error(new NotFoundError('City not found'));

      if (payload.name && payload.name !== city.name) {
        const dup = await CityRepository.findByName(payload.name);
        if (dup) return wrapper.error(new ConflictError('City name already used'));
      }

      const updated = await CityRepository.update(cityId, { name: payload.name || city.name });
      return wrapper.data(updated);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async remove(cityId) {
    try {
      const city = await CityRepository.findById(cityId);
      if (!city) return wrapper.error(new NotFoundError('City not found'));
      await CityRepository.remove(cityId);
      return wrapper.data({ message: 'City deleted' });
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }
}
