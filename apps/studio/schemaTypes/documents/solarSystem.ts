import {defineType, defineField} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons'

export const solarSystem = defineType({
  name: 'solarSystem',
  title: 'Solar system',
  type: 'document',
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
      initialValue: 'Our Solar System',
    }),
    defineField({
      name: 'introduction',
      title: 'Introduction',
      type: 'text',
      rows: 5,
      description: 'Overview shown at the top of the solar system page.',
    }),
  ],
})
