import {defineType, defineField} from 'sanity'

export const celestialBodyFacts = defineType({
  name: 'celestialBodyFacts',
  title: 'Facts',
  type: 'object',
  fields: [
    defineField({
      name: 'classification',
      title: 'Classification',
      type: 'string',
      description: 'e.g. G-type star, terrestrial planet, natural satellite',
    }),
    defineField({
      name: 'diameterKm',
      title: 'Diameter (km)',
      type: 'number',
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'massSolarMasses',
      title: 'Mass (solar masses)',
      type: 'number',
      description: 'Mass relative to the Sun (1 M☉ ≈ 1.989 × 10³⁰ kg).',
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'surfaceGravityMs2',
      title: 'Surface gravity (m/s²)',
      type: 'number',
    }),
    defineField({
      name: 'orbitalPeriodDays',
      title: 'Orbital period (Earth days)',
      type: 'number',
      hidden: ({document}) =>
        document?.bodyKind === 'sun' || document?.bodyKind === 'star',
    }),
    defineField({
      name: 'orbitalDistanceAu',
      title: 'Average distance from Sun (AU)',
      type: 'number',
      hidden: ({document}) =>
        document?.bodyKind === 'sun' ||
        document?.bodyKind === 'star' ||
        document?.bodyKind === 'moon',
    }),
    defineField({
      name: 'rotationPeriodHours',
      title: 'Rotation period (hours)',
      type: 'number',
    }),
    defineField({
      name: 'axialTiltDegrees',
      title: 'Axial tilt (degrees)',
      type: 'number',
    }),
    defineField({
      name: 'knownMoonCount',
      title: 'Known moons',
      type: 'number',
      validation: (rule) => rule.integer().min(0),
      hidden: ({document}) => document?.bodyKind === 'moon',
    }),
    defineField({
      name: 'atmosphere',
      title: 'Atmosphere',
      type: 'string',
    }),
    defineField({
      name: 'composition',
      title: 'Composition',
      type: 'text',
    }),
    defineField({
      name: 'discoveryYear',
      title: 'Discovery year',
      type: 'number',
      validation: (rule) => rule.integer().min(0).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'discoveredBy',
      title: 'Discovered by',
      type: 'string',
    }),
  ],
})
