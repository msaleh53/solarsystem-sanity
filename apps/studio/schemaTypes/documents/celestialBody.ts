import {defineType, defineField, defineArrayMember} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons'
import {imageAltField} from '../shared/imageWithAlt'

const bodyKindOptions = [
  {title: 'Sun', value: 'sun'},
  {title: 'Star', value: 'star'},
  {title: 'Planet', value: 'planet'},
  {title: 'Moon', value: 'moon'},
  {title: 'Dwarf planet', value: 'dwarfPlanet'},
  {title: 'Asteroid', value: 'asteroid'},
  {title: 'Comet', value: 'comet'},
  {title: 'Other', value: 'other'},
]

export const celestialBody = defineType({
  name: 'celestialBody',
  title: 'Celestial body',
  type: 'document',
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bodyKind',
      title: 'Body kind',
      type: 'string',
      options: {list: bodyKindOptions, layout: 'radio'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'parentBody',
      title: 'Orbits / belongs to',
      type: 'reference',
      to: [{type: 'celestialBody'}],
      description: 'Optional. Use for moons (parent planet) or similar relationships.',
      hidden: ({document}) => document?.bodyKind !== 'moon',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers appear first on the solar system page.',
      validation: (rule) => rule.required().integer(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'facts',
      title: 'Structured facts',
      type: 'celestialBodyFacts',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: {hotspot: true},
      fields: [imageAltField],
    }),
    defineField({
      name: 'gallery',
      title: 'Image gallery',
      type: 'array',
      of: [defineArrayMember({type: 'galleryImage'})],
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'sortOrderAsc',
      by: [{field: 'sortOrder', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'name', subtitle: 'bodyKind', media: 'heroImage'},
    prepare({title, subtitle, media}) {
      const label = bodyKindOptions.find((o) => o.value === subtitle)?.title ?? subtitle
      return {title, subtitle: label, media}
    },
  },
})
