import {createImageUrlBuilder} from '@sanity/image-url'
import {sanityClient} from 'sanity:client'
import type {SanityImage} from './types'

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: SanityImage | undefined) {
  return builder.image(source)
}

export function imageUrl(
  source: SanityImage | undefined,
  options?: {width?: number; height?: number},
): string | undefined {
  if (!source) return undefined
  let img = urlFor(source).auto('format').quality(80)
  if (options?.width) img = img.width(options.width)
  if (options?.height) img = img.height(options.height)
  return img.url()
}
