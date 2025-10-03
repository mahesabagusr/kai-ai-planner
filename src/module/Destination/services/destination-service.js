import * as wrapper from '@/helpers/utils/wrapper.js';
import DestinationRepository from '../repository/destination-repository.js';
import { BadRequestError, NotFoundError } from '@/helpers/error/index.js';

export default class DestinationService {
  static async create(payload) {
    try {
      const { opening_hour, transport_available, ...data } = payload;
      const destination = await DestinationRepository.create(data);
      if (opening_hour) {
        await DestinationRepository.upsertOpeningHour(destination.destination_id, opening_hour);
      }
      if (transport_available) {
        await DestinationRepository.upsertTransportAvailable(destination.destination_id, transport_available);
      }
      const fresh = await DestinationRepository.findById(destination.destination_id);
      return wrapper.data(fresh);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async list(filters) {
    try {
      const list = await DestinationRepository.list(filters);
      return wrapper.data(list);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async getById(id) {
    try {
      const dest = await DestinationRepository.findById(id);
      if (!dest) return wrapper.error(new NotFoundError('Destination not found'));

      const { opening_hours, transport_available, ...data } = dest;

      const payload = {
        ...data,
        opening_hours: opening_hours?.[0] || null,
        transport_available: transport_available?.[0] || null
      };

      return wrapper.data(payload);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }


  static async update(id, payload) {
    try {
      const existing = await DestinationRepository.findById(id);
      if (!existing) return wrapper.error(new NotFoundError('Destination not found'));
      const { opening_hour, transport_available, ...data } = payload;
      const updated = await DestinationRepository.update(id, data);
      if (opening_hour) {
        await DestinationRepository.upsertOpeningHour(id, opening_hour);
      }
      if (transport_available) {
        await DestinationRepository.upsertTransportAvailable(id, transport_available);
      }
      const fresh = await DestinationRepository.findById(updated.destination_id);
      return wrapper.data(fresh);
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }

  static async remove(id) {
    try {
      const existing = await DestinationRepository.findById(id);
      if (!existing) return wrapper.error(new NotFoundError('Destination not found'));
      await DestinationRepository.delete(id);
      return wrapper.data({ message: 'Destination deleted' });
    } catch (err) {
      return wrapper.error(new BadRequestError(err.message));
    }
  }
}
