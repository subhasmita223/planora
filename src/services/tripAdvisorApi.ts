import { mockHotels } from './mockData';

interface TripAdvisorHotel {
  name: string;
  rating?: number;
  numberOfReviews?: number;
  priceFrom?: number;
  location?: string;
  image?: string;
  amenities?: string[];
  url?: string;
}

class TripAdvisorApiService {
  private baseUrl = 'https://ioifldpjlfotqvtaidem.supabase.co/functions/v1/search-tripadvisor';

  async searchHotels(query: string, maxItems: number = 10): Promise<TripAdvisorHotel[]> {
    console.log('🧪 DEMO MODE: Returning mock hotels for', query);

    // simulate API delay (looks real in video)
    await new Promise((res) => setTimeout(res, 600));

    return mockHotels.slice(0, maxItems).map((hotel) => ({
      name: hotel.name,
      rating: hotel.rating,
      numberOfReviews: hotel.reviewCount,
      priceFrom: hotel.pricePerNight,
      location: hotel.location,
      image: hotel.image,
      amenities: hotel.amenities,
      url: 'https://www.tripadvisor.com'
    }));
  }
}

export const tripAdvisorApi = new TripAdvisorApiService();
export type { TripAdvisorHotel };
