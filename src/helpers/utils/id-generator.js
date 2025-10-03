import { customAlphabet } from 'nanoid';

const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyz', 12);

export const generateId = {
  user: () => `user_${nanoid()}`,
  city: () => `city_${nanoid()}`,
  destination: () => `dest_${nanoid()}`,
  hotel: () => `hotel_${nanoid()}`,
  station: () => `station_${nanoid()}`,
  trip: () => `trip_${nanoid()}`,
  openingHour: () => `hours_${nanoid()}`,
  transport: () => `trans_${nanoid()}`,
  generic: () => nanoid(),
};

export const isValidId = (id, prefix = null) => {
  if (!id || typeof id !== 'string') return false;

  if (prefix) {
    return id.startsWith(`${prefix}_`) && id.length > prefix.length + 1;
  }

  return /^[a-z]+_[0-9a-z]{12}$/.test(id);
};

export const getIdPrefix = (id) => {
  if (!id || typeof id !== 'string') return null;
  const parts = id.split('_');
  return parts.length > 1 ? parts[0] : null;
};
