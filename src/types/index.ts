export interface ApodData {
  date: string
  explanation: string
  hdurl?: string
  media_type: string
  service_version: string
  title: string
  url: string
  thumbnail_url?: string
  copyright?: string
  concepts?: string[]
  dominant_color?: string
}

export interface NeoObject {
  id: string
  name: string
  nasa_jpl_url: string
  absolute_magnitude_h: number
  estimated_diameter: {
    kilometers: { estimated_diameter_min: number; estimated_diameter_max: number }
    meters: { estimated_diameter_min: number; estimated_diameter_max: number }
    miles: { estimated_diameter_min: number; estimated_diameter_max: number }
    feet: { estimated_diameter_min: number; estimated_diameter_max: number }
  }
  is_potentially_hazardous_asteroid: boolean
  close_approach_data: CloseApproach[]
  orbital_data?: OrbitalData
}

export interface CloseApproach {
  close_approach_date: string
  close_approach_date_full: string
  epoch_date_close_approach: number
  relative_velocity: { kilometers_per_second: string; kilometers_per_hour: string; miles_per_hour: string }
  miss_distance: { astronomical: string; lunar: string; kilometers: string; miles: string }
  orbiting_body: string
}

export interface OrbitalData {
  orbit_id: string
  orbit_determination_date: string
  orbit_uncertainty: string
  minimum_orbit_intersection: string
  eccentricity: string
  semi_major_axis: string
  inclination: string
  orbital_period: string
}

export interface NeoFeed {
  element_count: number
  near_earth_objects: Record<string, NeoObject[]>
}

export interface DonkiEvent {
  activityID: string
  catalogNumber: string
  eventDate: string
  sourceLocation: string
  active: string
  instruments: { id: string; displayName: string }[]
  linkedEvents?: { activityID: string }[]
  note?: string
}

export interface EpicImage {
  identifier: string
  caption: string
  image: string
  version: string
  date: string
  centroid_coordinates: { lat: number; lon: number }
  dscovr_j2000_position: { x: number; y: number; z: number }
  lunar_j2000_position: { x: number; y: number; z: number }
  sun_j2000_position: { x: number; y: number; z: number }
}

export interface NasaImageResult {
  data: NasaImageItem[]
  links: { href: string; rel: string; prompt: string }[]
  metadata: { total_hits: number }
}

export interface NasaImageItem {
  nasa_id: string
  title: string
  description: string
  date_created: string
  media_type: string
  keywords?: string[]
  center?: string
  photographer?: string
  location?: string
}

export interface NasaSearchResponse {
  collection: {
    items: { data: NasaImageItem[]; links: { href: string }[] }[]
    metadata: { total_hits: number }
  }
}

export type AsteroidHazardLevel = 'safe' | 'moderate' | 'high' | 'critical'
