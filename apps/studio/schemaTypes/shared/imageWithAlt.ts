import {defineField} from 'sanity'

export const imageAltField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  validation: (rule) =>
    rule.required().warning('Alt text helps accessibility and SEO'),
})

export const imageCaptionField = defineField({
  name: 'caption',
  title: 'Caption',
  type: 'string',
})
