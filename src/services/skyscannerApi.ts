import { mockFlights } from './mockData';

export interface SkyscannerFlight {
  price: number;
  currency: string;
  airline: {
    name: string;
    code: string;
    logo?: string;
  };
  flightNumber: string;
  departure: {
    time: string;
    date: string;
    airport: string;
    city: string;
  };
  arrival: {
    time: string;
    date: string;
    airport: string;
    city: string;
  };
  duration: string;
  stops: number;
  bookingUrl?: string;
}

export interface FlightApiResponse {
  flights: SkyscannerFlight[];
  source: string;
  totalResults: number;
}

class SkyscannerApiService {
  private baseUrl = 'https://ioifldpjlfotqvtaidem.supabase.co/functions/v1/search-flights';

  async searchFlights(
    from: string, 
    to: string, 
    departDate: string, 
    returnDate?: string
  ): Promise<FlightApiResponse> {
    console.log('🧪 DEMO MODE: Returning mock flights', { from, to, departDate, returnDate });

    // Simulate API delay for realism in demo
    await new Promise((res) => setTimeout(res, 600));

    return {
      flights: mockFlights.map((f) => ({
        price: f.price,
        currency: 'USD',
        airline: f.airline,
        flightNumber: f.flightNumber,
        departure: f.departure,
        arrival: f.arrival,
        duration: f.duration,
        stops: f.stops,
        bookingUrl: 'https://www.skyscanner.com'
      })),
      source: 'mock-data',
      totalResults: mockFlights.length
    };
  }
}

// ✅ THIS LINE WAS MISSING
export const skyscannerApi = new SkyscannerApiService();
