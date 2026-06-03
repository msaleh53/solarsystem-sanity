import {sanityClient} from 'sanity:client'
import type {CelestialBodyDetail, HomePageData} from './types'

export const HOME_PAGE_QUERY = `{
  "system": *[_type == "solarSystem" && _id == "solarSystem"][0]{
    title,
    introduction
  },
  "bodies": *[_type == "celestialBody"] | order(sortOrder asc) {
    _id,
    name,
    "slug": slug.current,
    bodyKind,
    summary,
    sortOrder,
    facts,
    heroImage{
      ...,
      "alt": coalesce(alt, asset->altText)
    },
    gallery[]{
      _key,
      caption,
      image{
        ...,
        "alt": coalesce(alt, asset->altText)
      }
    },
    parentBody->{
      name,
      "slug": slug.current
    }
  }
}`

export async function getHomePageData(): Promise<HomePageData> {
  return sanityClient.fetch<HomePageData>(HOME_PAGE_QUERY)
}

export const ALL_BODY_SLUGS_QUERY = `*[_type == "celestialBody" && defined(slug.current)]{"slug": slug.current}`

export const BODY_BY_SLUG_QUERY = `*[_type == "celestialBody" && slug.current == $slug][0]{
  _id,
  name,
  "slug": slug.current,
  bodyKind,
  summary,
  sortOrder,
  facts,
  heroImage{
    ...,
    "alt": coalesce(alt, asset->altText)
  },
  gallery[]{
    _key,
    caption,
    image{
      ...,
      "alt": coalesce(alt, asset->altText)
    }
  },
  parentBody->{
    name,
    "slug": slug.current,
    bodyKind
  },
  "relatedBodies": *[_type == "celestialBody" && parentBody._ref == ^._id] | order(sortOrder asc) {
    _id,
    name,
    "slug": slug.current,
    bodyKind,
    summary,
    heroImage{
      ...,
      "alt": coalesce(alt, asset->altText)
    },
    facts{ diameterKm, orbitalPeriodDays, orbitalDistanceAu }
  }
}`

export async function getAllBodySlugs(): Promise<{slug: string}[]> {
  return sanityClient.fetch(ALL_BODY_SLUGS_QUERY)
}

export async function getBodyBySlug(slug: string): Promise<CelestialBodyDetail | null> {
  return sanityClient.fetch(BODY_BY_SLUG_QUERY, {slug})
}
