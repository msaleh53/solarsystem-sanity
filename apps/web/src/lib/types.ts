import type {SanityImageSource} from '@sanity/image-url'

export type SanityImage = SanityImageSource & {
  alt?: string
}

export type GalleryImage = {
  _key: string
  caption?: string
  image?: SanityImage
}

export type CelestialBodyFacts = {
  classification?: string
  diameterKm?: number
  massSolarMasses?: number
  surfaceGravityMs2?: number
  orbitalPeriodDays?: number
  orbitalDistanceAu?: number
  rotationPeriodHours?: number
  axialTiltDegrees?: number
  knownMoonCount?: number
  atmosphere?: string
  composition?: string
  discoveryYear?: number
  discoveredBy?: string
}

export type ParentBody = {
  name: string
  slug: string
}

export type CelestialBody = {
  _id: string
  name: string
  slug: string
  bodyKind: string
  summary?: string
  sortOrder: number
  facts?: CelestialBodyFacts
  heroImage?: SanityImage
  gallery?: GalleryImage[]
  parentBody?: ParentBody | null
}

export type SolarSystem = {
  title: string
  introduction?: string
}

export type HomePageData = {
  system: SolarSystem | null
  bodies: CelestialBody[]
}

export type RelatedBody = {
  _id: string
  name: string
  slug: string
  bodyKind: string
  summary?: string
  heroImage?: SanityImage
  facts?: Pick<CelestialBodyFacts, 'diameterKm' | 'orbitalPeriodDays' | 'orbitalDistanceAu'>
}

export type CelestialBodyDetail = CelestialBody & {
  relatedBodies: RelatedBody[]
}
