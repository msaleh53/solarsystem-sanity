import {defineType, defineField} from 'sanity'
import {ImageIcon} from '@sanity/icons'
import {imageAltField, imageCaptionField} from '../shared/imageWithAlt'

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Gallery image',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
      fields: [imageAltField],
    }),
    imageCaptionField,
  ],
  preview: {
    select: {title: 'caption', media: 'image'},
  },
})
