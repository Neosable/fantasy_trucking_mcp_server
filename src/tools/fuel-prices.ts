//fuel price data and functions
//this is the core of the mcp server, it will be used to get fuel prices for the game

interface FuelPrice {
    station_id: number;
    station_name: string;
    price_per_gallon: number;
    created_at: string; // ISO date string
}

// Step 2: Mock Fuel Price Data
const mockPrices: { [Key:number]: FuelPrice } = {
    1: {
        station_id: 1,
        station_name: "Love's Travel Stop",
        price_per_gallon: 3.45,
        created_at: new Date().toISOString()
    },
    2: {
        station_id: 2,
        station_name: "Pilot Flying J",
        price_per_gallon: 3.55,
        created_at: new Date().toISOString()
    },
    3: {
        station_id: 3,
        station_name: "TA/Petro",
        price_per_gallon: 3.50,
        created_at: new Date().toISOString()
    },
    4: {
        station_id: 4,
        station_name: "Speedway",
        price_per_gallon: 3.25,
        created_at: new Date().toISOString()    
    },
};

// get a single fuel price by station id
export async function getFuelPrice(StationId: number): Promise<FuelPrice | null> {
    // Simulate an API call delay
    await new Promise(resolve => setTimeout(resolve, 50));
    //return the price or null if not found
    return mockPrices[StationId] || null;
}

// get all fuel prices
export async function getAllFuelPrices(): Promise<FuelPrice[]> {
    // Simulate an API call delay
    await new Promise(resolve => setTimeout(resolve, 50));
    //return all prices as an array
    return Object.values(mockPrices);
}

// update a fuel price (for testing purposes)
export async function updateFuelPrice(
  stationId: number,
  newPrice: number
): Promise<FuelPrice | null> {
  if (!mockPrices[stationId]) return null;

  mockPrices[stationId] = {
    ...mockPrices[stationId],
    price_per_gallon: newPrice,
    created_at: new Date().toISOString(),
  };

  return mockPrices[stationId];
}