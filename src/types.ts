export type LocationType = 'paramo' | 'nevado' | 'reserva' | 'exploracion' | 'maritima' | 'selva' | 'laguna';

export type ImpactLevel = 'low' | 'medium' | 'high'; // For exploration sites: Green, Yellow, Red

export interface MapLocation {
  id: string;
  name: string;
  type: LocationType;
  coordinates: [number, number]; // [latitude, longitude]
  description: string;
  impact?: ImpactLevel; 
}
