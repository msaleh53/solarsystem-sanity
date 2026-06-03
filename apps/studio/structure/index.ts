import type {StructureResolver} from 'sanity/structure'
import {EarthGlobeIcon} from '@sanity/icons'

const EXCLUDED_FROM_AUTO_LIST = ['solarSystem', 'celestialBody']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Solar system')
        .icon(EarthGlobeIcon)
        .child(
          S.document().schemaType('solarSystem').documentId('solarSystem').title('Solar system'),
        ),
      S.divider(),
      S.documentTypeListItem('celestialBody').title('Celestial bodies'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !EXCLUDED_FROM_AUTO_LIST.includes(listItem.getId() as string),
      ),
    ])
