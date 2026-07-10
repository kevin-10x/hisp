import type { ApodData, NeoFeed, NeoObject, DonkiEvent, EpicImage, NasaSearchResponse } from '../types'

const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
const isDev = import.meta.env.DEV
const NASA_BASE = 'https://api.nasa.gov'
const PROXY_BASE = '/api/nasa'

function getBase(): string {
  return isDev ? PROXY_BASE : NASA_BASE
}

function needsApiKey(url: string): boolean {
  return url.startsWith(NASA_BASE) || url.includes('api.nasa.gov')
}

async function fetchJson<T>(url: string): Promise<T> {
  let fullUrl = url
  if (isDev && url.startsWith(PROXY_BASE)) {
    fullUrl = url
  } else if (!url.includes('api_key=') && needsApiKey(url)) {
    const sep = url.includes('?') ? '&' : '?'
    fullUrl = `${url}${sep}api_key=${API_KEY}`
  }
  const res = await fetch(fullUrl)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`NASA API error ${res.status}: ${text || res.statusText}`)
  }
  return res.json()
}

export const apodApi = {
  getToday: () => fetchJson<ApodData>(`${getBase()}/planetary/apod`),
  getByDate: (date: string) => fetchJson<ApodData>(`${getBase()}/planetary/apod?date=${date}`),
  getRange: (start: string, end: string) =>
    fetchJson<ApodData[]>(`${getBase()}/planetary/apod?start_date=${start}&end_date=${end}`),
}

export const neoApi = {
  getFeed: (startDate: string) =>
    fetchJson<NeoFeed>(`${getBase()}/neo/rest/v1/feed?start_date=${startDate}`),
  getAsteroid: (id: string) =>
    fetchJson<NeoObject>(`${getBase()}/neo/rest/v1/lookup?asteroid_id=${id}`),
  getBrowse: (page = 0) =>
    fetchJson<{ near_earth_objects: NeoObject[] }>(
      `${getBase()}/neo/rest/v1/browse?page=${page}&size=20`
    ),
}

export const donkiApi = {
  getSolarFlares: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams()
    if (startDate) params.set('start_date', startDate)
    if (endDate) params.set('end_date', endDate)
    return fetchJson<DonkiEvent[]>(`${getBase()}/DONKI/FLR?${params}`)
  },
  getCme: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams()
    if (startDate) params.set('start_date', startDate)
    if (endDate) params.set('end_date', endDate)
    return fetchJson<DonkiEvent[]>(`${getBase()}/DONKI/CME?${params}`)
  },
  getGeostorms: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams()
    if (startDate) params.set('start_date', startDate)
    if (endDate) params.set('end_date', endDate)
    return fetchJson<DonkiEvent[]>(`${getBase()}/DONKI/GST?${params}`)
  },
  getNotifications: () => fetchJson<DonkiEvent[]>(`${getBase()}/DONKI/notifications?api_key=${API_KEY}`),
}

export const epicApi = {
  getNatural: () => fetchJson<EpicImage[]>(`${getBase()}/EPIC/api/natural/images`),
  getEnhanced: () => fetchJson<EpicImage[]>(`${getBase()}/EPIC/api/enhanced/images`),
  getNaturalByDate: (date: string) =>
    fetchJson<EpicImage[]>(`${getBase()}/EPIC/api/natural/date/${date}`),
}

export const imageSearchApi = {
  search: (query: string, page = 1) =>
    fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&page=${page}`
    ).then((r): Promise<NasaSearchResponse> => r.json()),
}

export function getEpicImageUrl(image: EpicImage, type: 'natural' | 'enhanced' = 'natural'): string {
  const dateStr = image.date.split(' ')[0].replace(/-/g, '/')
  return `https://epic.gsfc.nasa.gov/archive/${type}/${dateStr}/png/${image.image}.png`
}

export function getApodImageUrl(apod: ApodData, hd = false): string {
  if (apod.media_type !== 'image') return apod.url
  return hd && apod.hdurl ? apod.hdurl : apod.url
}

export function formatDistance(km: string): string {
  const n = parseFloat(km)
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B km`
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M km`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K km`
  return `${n.toFixed(1)} km`
}

export function getHazardLevel(hazardous: boolean, diameterMin: number, diameterMax: number): string {
  if (!hazardous) return 'safe'
  const avg = (diameterMin + diameterMax) / 2
  if (avg > 1000) return 'critical'
  if (avg > 140) return 'high'
  return 'moderate'
}
