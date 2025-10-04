import * as wrapper from '@/helpers/utils/wrapper.js';
import TripRepository from '../repository/trip-repository.js';
import { BadRequestError, NotFoundError } from '@/helpers/error/index.js';

export default class TripService {
  static async saveAIItinerary(payload) {
    try {
      const {
        user_id,
        start_date,
        end_date,
        recommendations,
        selected_hotel_ids = [],
        hotel_options = [],
        check_in_date,
        check_out_date,
        room_count = 1,
        people_count = 1,
        budget,
        total_estimated_cost,
      } = payload;

      const destinationIds = recommendations
        .filter(rec => rec.type === 'place' && rec.destination_id)
        .map(rec => rec.destination_id);

      if (destinationIds.length === 0) {
        return wrapper.error(new BadRequestError('No valid destinations found in recommendations'));
      }

      const uniqueDestinationIds = [...new Set(destinationIds)];

      const selectedHotelsData = hotel_options.filter(h => selected_hotel_ids.includes(h.hotel_id));

      let totalHotelCost = 0;
      const hotelData = [];

      if (selected_hotel_ids.length > 0 && check_in_date && check_out_date) {
        for (const hotel of selectedHotelsData) {
          const checkInDate = new Date(check_in_date);
          const checkOutDate = new Date(check_out_date);
          const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
          const totalPrice = hotel.pricePerNight * nights * room_count;
          totalHotelCost += totalPrice;

          hotelData.push({
            hotel_id: hotel.hotel_id,
            check_in: checkInDate,
            check_out: checkOutDate,
            room_count: room_count,
            total_price: totalPrice,
          });
        }
      }

      const activityCost = total_estimated_cost || 0;
      const totalCost = activityCost + totalHotelCost;

      const tripData = {
        start_date: new Date(start_date),
        end_date: end_date ? new Date(end_date) : null,
        user_id: user_id,
        recommendations: recommendations,
        selected_hotels: selectedHotelsData,
        total_cost: totalCost,
        budget: budget || null,
        people_count: people_count,
        check_in: check_in_date ? new Date(check_in_date) : null,
        check_out: check_out_date ? new Date(check_out_date) : null,
      };

      const savedTrip = await TripRepository.saveAIItinerary(
        tripData,
        uniqueDestinationIds,
        hotelData
      );

      return wrapper.data({
        trip: savedTrip,
        summary: {
          destinations_count: uniqueDestinationIds.length,
          hotels_count: hotelData.length,
          total_estimated_cost: payload.total_estimated_cost || 0,
          people_count: people_count,
        },
      });

    } catch (err) {
      console.error('Save AI Itinerary Error:', err);
      return wrapper.error(new BadRequestError(err.message || 'Failed to save itinerary'));
    }
  }

  static async getUserTrips(user_id) {
    try {
      const trips = await TripRepository.findByUserId(user_id);

      const tripsCardData = trips.map(trip => {

        const destinationsCount = trip.recommendations?.filter(
          rec => rec.type === 'place'
        ).length || 0;

        const startDate = new Date(trip.start_date);
        const endDate = new Date(trip.end_date);
        const durationDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

        const cities = [...new Set(
          trip.destinations?.map(d => d.destination?.city?.name).filter(Boolean) || []
        )];

        const hotelNames = trip.hotels?.map(h => h.hotel?.name).filter(Boolean) || [];

        return {
          trip_id: trip.trip_id,
          start_date: trip.start_date,
          end_date: trip.end_date,
          duration_days: durationDays,
          title: `${cities.join(', ')} Trip`,
          destinations_count: destinationsCount,
          cities: cities,
          hotels_count: trip.hotels?.length || 0,
          hotel_names: hotelNames,
          people_count: trip.people_count,
          total_cost: trip.total_cost,
          budget: trip.budget,
          created_at: trip.created_at,
        };
      });

      return wrapper.data(tripsCardData);
    } catch (err) {
      console.error('Get User Trips Error:', err);
      return wrapper.error(new BadRequestError(err.message || 'Failed to get user trips'));
    }
  }

  static async getTripDetail(trip_id) {
    try {
      const trip = await TripRepository.findById(trip_id);

      if (!trip) {
        return wrapper.error(new NotFoundError('Trip not found'));
      }

      return wrapper.data(trip);
    } catch (err) {
      console.error('Get Trip Detail Error:', err);
      return wrapper.error(new BadRequestError(err.message || 'Failed to get trip detail'));
    }
  }
}
