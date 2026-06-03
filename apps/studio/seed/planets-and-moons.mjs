import {mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {execSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'
import {dirname, join} from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

/** @param {string} parentId */
function parentRef(parentId) {
  return {_type: 'reference', _ref: `celestialBody-${parentId}`}
}

/** @param {Record<string, unknown>} fields */
function facts(fields) {
  return {_type: 'celestialBodyFacts', ...fields}
}

/** @param {object} body */
function doc(body) {
  const document = {
    _id: `celestialBody-${body.id}`,
    _type: 'celestialBody',
    name: body.name,
    slug: {_type: 'slug', current: body.slug ?? body.id},
    bodyKind: body.kind,
    sortOrder: body.sort,
    summary: body.summary,
    facts: facts(body.facts),
  }
  if (body.parent) {
    document.parentBody = parentRef(body.parent)
  }
  return document
}

const bodies = [
  // — Planets (orbital order) —
  {
    id: 'mercury',
    name: 'Mercury',
    kind: 'planet',
    sort: 10,
    summary:
      'The smallest planet and closest to the Sun, Mercury is a rocky world with extreme temperature swings and a heavily cratered surface.',
    facts: {
      classification: 'Terrestrial planet',
      diameterKm: 4879,
      massSolarMasses: 1.66e-7,
      surfaceGravityMs2: 3.7,
      orbitalDistanceAu: 0.387,
      orbitalPeriodDays: 88,
      rotationPeriodHours: 1407.6,
      axialTiltDegrees: 0.03,
      knownMoonCount: 0,
      atmosphere: 'Exosphere only',
      composition: 'Large iron core with a silicate mantle and crust',
    },
  },
  {
    id: 'venus',
    name: 'Venus',
    kind: 'planet',
    sort: 20,
    summary:
      'Similar in size to Earth, Venus is shrouded in thick clouds and has a runaway greenhouse atmosphere making it the hottest planet in the Solar System.',
    facts: {
      classification: 'Terrestrial planet',
      diameterKm: 12104,
      massSolarMasses: 2.447e-6,
      surfaceGravityMs2: 8.87,
      orbitalDistanceAu: 0.723,
      orbitalPeriodDays: 225,
      rotationPeriodHours: -5832,
      axialTiltDegrees: 177.4,
      knownMoonCount: 0,
      atmosphere: 'Dense CO₂ with sulfuric acid clouds',
      composition: 'Rocky interior with basaltic surface',
    },
  },
  {
    id: 'earth',
    name: 'Earth',
    kind: 'planet',
    sort: 30,
    summary:
      'Our home world, Earth is the only known planet with liquid water oceans on its surface and abundant life.',
    facts: {
      classification: 'Terrestrial planet',
      diameterKm: 12742,
      massSolarMasses: 3.003e-6,
      surfaceGravityMs2: 9.81,
      orbitalDistanceAu: 1,
      orbitalPeriodDays: 365.25,
      rotationPeriodHours: 23.93,
      axialTiltDegrees: 23.44,
      knownMoonCount: 1,
      atmosphere: 'Nitrogen–oxygen with trace gases',
      composition: 'Iron-nickel core, silicate mantle, and continental crust',
    },
  },
  {
    id: 'moon',
    name: 'Moon',
    kind: 'moon',
    sort: 31,
    parent: 'earth',
    summary:
      "Earth's only natural satellite, the Moon governs tides and has been a destination for human exploration.",
    facts: {
      classification: 'Natural satellite',
      diameterKm: 3474,
      massSolarMasses: 3.694e-8,
      surfaceGravityMs2: 1.62,
      orbitalPeriodDays: 27.3,
      rotationPeriodHours: 655.7,
      axialTiltDegrees: 6.68,
      composition: 'Differentiated rocky body with anorthositic highlands and basaltic maria',
    },
  },
  {
    id: 'mars',
    name: 'Mars',
    kind: 'planet',
    sort: 40,
    summary:
      'The Red Planet, Mars is a cold desert world with the largest volcano and canyon in the Solar System and evidence of ancient water.',
    facts: {
      classification: 'Terrestrial planet',
      diameterKm: 6779,
      massSolarMasses: 3.226e-7,
      surfaceGravityMs2: 3.71,
      orbitalDistanceAu: 1.524,
      orbitalPeriodDays: 687,
      rotationPeriodHours: 24.6,
      axialTiltDegrees: 25.19,
      knownMoonCount: 2,
      atmosphere: 'Thin CO₂ with dust storms',
      composition: 'Iron sulfide core, silicate mantle, and basaltic crust',
    },
  },
  {
    id: 'phobos',
    name: 'Phobos',
    kind: 'moon',
    sort: 41,
    parent: 'mars',
    summary: 'The larger and innermost of Mars’s two moons, Phobos is a small, irregularly shaped body spiraling inward toward the planet.',
    facts: {
      classification: 'Natural satellite',
      diameterKm: 22.4,
      massSolarMasses: 6.39e-11,
      surfaceGravityMs2: 0.0057,
      orbitalPeriodDays: 0.32,
      composition: 'C-type asteroid-like rock, possibly a captured rubble-pile',
      discoveryYear: 1877,
      discoveredBy: 'Asaph Hall',
    },
  },
  {
    id: 'deimos',
    name: 'Deimos',
    kind: 'moon',
    sort: 42,
    parent: 'mars',
    summary: 'The smaller, outer moon of Mars, Deimos is one of the smallest known moons in the Solar System.',
    facts: {
      classification: 'Natural satellite',
      diameterKm: 12.4,
      massSolarMasses: 1.48e-11,
      surfaceGravityMs2: 0.003,
      orbitalPeriodDays: 1.26,
      composition: 'Carbon-rich rock similar to C-type asteroids',
      discoveryYear: 1877,
      discoveredBy: 'Asaph Hall',
    },
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    kind: 'planet',
    sort: 50,
    summary:
      'The largest planet, Jupiter is a gas giant with a Great Red Spot storm and dozens of moons including the four Galilean satellites.',
    facts: {
      classification: 'Gas giant',
      diameterKm: 139820,
      massSolarMasses: 9.5458e-4,
      surfaceGravityMs2: 24.79,
      orbitalDistanceAu: 5.204,
      orbitalPeriodDays: 4333,
      rotationPeriodHours: 9.93,
      axialTiltDegrees: 3.13,
      knownMoonCount: 95,
      atmosphere: 'Hydrogen and helium with ammonia and methane clouds',
      composition: 'Mostly hydrogen and helium; possible rocky core',
    },
  },
  {
    id: 'io',
    name: 'Io',
    kind: 'moon',
    sort: 51,
    parent: 'jupiter',
    summary:
      'The most volcanically active body in the Solar System, Io is stretched and heated by Jupiter’s gravity.',
    facts: {
      classification: 'Galilean moon',
      diameterKm: 3643,
      massSolarMasses: 8.93e-8,
      surfaceGravityMs2: 1.796,
      orbitalPeriodDays: 1.77,
      composition: 'Silicate rock with sulfur deposits from active volcanism',
      discoveryYear: 1610,
      discoveredBy: 'Galileo Galilei',
    },
  },
  {
    id: 'europa',
    name: 'Europa',
    kind: 'moon',
    sort: 52,
    parent: 'jupiter',
    summary:
      'A smooth, icy moon of Jupiter thought to hide a subsurface ocean that may harbor conditions suitable for life.',
    facts: {
      classification: 'Galilean moon',
      diameterKm: 3121,
      massSolarMasses: 4.8e-8,
      surfaceGravityMs2: 1.314,
      orbitalPeriodDays: 3.55,
      composition: 'Water-ice shell over a rocky interior and probable subsurface ocean',
      discoveryYear: 1610,
      discoveredBy: 'Galileo Galilei',
    },
  },
  {
    id: 'ganymede',
    name: 'Ganymede',
    kind: 'moon',
    sort: 53,
    parent: 'jupiter',
    summary:
      'The largest moon in the Solar System, Ganymede is bigger than Mercury and has its own magnetic field.',
    facts: {
      classification: 'Galilean moon',
      diameterKm: 5268,
      massSolarMasses: 1.48e-7,
      surfaceGravityMs2: 1.428,
      orbitalPeriodDays: 7.15,
      composition: 'Differentiated rock and ice with a possible subsurface ocean',
      discoveryYear: 1610,
      discoveredBy: 'Galileo Galilei',
    },
  },
  {
    id: 'callisto',
    name: 'Callisto',
    kind: 'moon',
    sort: 54,
    parent: 'jupiter',
    summary:
      'The outermost Galilean moon, Callisto is heavily cratered and among the most ancient surfaces in the Solar System.',
    facts: {
      classification: 'Galilean moon',
      diameterKm: 4821,
      massSolarMasses: 1.08e-7,
      surfaceGravityMs2: 1.235,
      orbitalPeriodDays: 16.69,
      composition: 'Rock and water ice with a subsurface ocean possible',
      discoveryYear: 1610,
      discoveredBy: 'Galileo Galilei',
    },
  },
  {
    id: 'saturn',
    name: 'Saturn',
    kind: 'planet',
    sort: 60,
    summary:
      'Famous for its spectacular ring system, Saturn is a gas giant with many moons including cloud-shrouded Titan.',
    facts: {
      classification: 'Gas giant',
      diameterKm: 116460,
      massSolarMasses: 2.8604e-4,
      surfaceGravityMs2: 10.44,
      orbitalDistanceAu: 9.583,
      orbitalPeriodDays: 10759,
      rotationPeriodHours: 10.7,
      axialTiltDegrees: 26.73,
      knownMoonCount: 146,
      atmosphere: 'Hydrogen and helium with ammonia ice clouds',
      composition: 'Hydrogen and helium atmosphere; likely rocky core',
    },
  },
  {
    id: 'titan',
    name: 'Titan',
    kind: 'moon',
    sort: 61,
    parent: 'saturn',
    summary:
      'Saturn’s largest moon, Titan has a thick nitrogen atmosphere and lakes of liquid methane and ethane on its surface.',
    facts: {
      classification: 'Major moon',
      diameterKm: 5149,
      massSolarMasses: 7.96e-8,
      surfaceGravityMs2: 1.352,
      orbitalPeriodDays: 15.95,
      atmosphere: 'Dense nitrogen with methane and ethane',
      composition: 'Rock and ice interior with hydrocarbon lakes on the surface',
      discoveryYear: 1655,
      discoveredBy: 'Christiaan Huygens',
    },
  },
  {
    id: 'enceladus',
    name: 'Enceladus',
    kind: 'moon',
    sort: 62,
    parent: 'saturn',
    summary:
      'A small icy moon of Saturn that vents water vapor and ice from geysers at its south pole, hinting at a subsurface ocean.',
    facts: {
      classification: 'Major moon',
      diameterKm: 504,
      massSolarMasses: 1.08e-8,
      surfaceGravityMs2: 0.113,
      orbitalPeriodDays: 1.37,
      composition: 'Water-ice crust over a subsurface salty ocean',
      discoveryYear: 1789,
      discoveredBy: 'William Herschel',
    },
  },
  {
    id: 'rhea',
    name: 'Rhea',
    kind: 'moon',
    sort: 63,
    parent: 'saturn',
    summary: 'Saturn’s second-largest moon, Rhea is an icy, heavily cratered world with a tenuous oxygen exosphere.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1528,
      massSolarMasses: 3.9e-8,
      surfaceGravityMs2: 0.264,
      orbitalPeriodDays: 4.52,
      composition: 'Water ice and rock',
      discoveryYear: 1672,
      discoveredBy: 'Giovanni Domenico Cassini',
    },
  },
  {
    id: 'iapetus',
    name: 'Iapetus',
    kind: 'moon',
    sort: 64,
    parent: 'saturn',
    summary:
      'Known for its two-tone coloration, Iapetus has a bright trailing hemisphere and a dark leading hemisphere.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1468,
      massSolarMasses: 3.45e-8,
      surfaceGravityMs2: 0.223,
      orbitalPeriodDays: 79.33,
      composition: 'Mostly water ice with dark organic material on one hemisphere',
      discoveryYear: 1671,
      discoveredBy: 'Giovanni Domenico Cassini',
    },
  },
  {
    id: 'dione',
    name: 'Dione',
    kind: 'moon',
    sort: 65,
    parent: 'saturn',
    summary:
      'An icy moon of Saturn with bright cliffs and a subsurface ocean may exist beneath its fractured surface.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1123,
      massSolarMasses: 1.95e-8,
      surfaceGravityMs2: 0.232,
      orbitalPeriodDays: 2.74,
      composition: 'Ice-rich body with a rocky core',
      discoveryYear: 1684,
      discoveredBy: 'Giovanni Domenico Cassini',
    },
  },
  {
    id: 'uranus',
    name: 'Uranus',
    kind: 'planet',
    sort: 70,
    summary:
      'An ice giant tipped on its side, Uranus has a faint ring system and a family of icy moons named after literary characters.',
    facts: {
      classification: 'Ice giant',
      diameterKm: 50724,
      massSolarMasses: 4.366e-5,
      surfaceGravityMs2: 8.69,
      orbitalDistanceAu: 19.18,
      orbitalPeriodDays: 30687,
      rotationPeriodHours: -17.24,
      axialTiltDegrees: 97.77,
      knownMoonCount: 28,
      atmosphere: 'Hydrogen, helium, and methane (giving a blue-green hue)',
      composition: 'Icy mantle of water, ammonia, and methane over a rocky core',
    },
  },
  {
    id: 'titania',
    name: 'Titania',
    kind: 'moon',
    sort: 71,
    parent: 'uranus',
    summary: 'The largest moon of Uranus, Titania shows evidence of past geological activity and faulted terrain.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1578,
      massSolarMasses: 4.42e-8,
      surfaceGravityMs2: 0.379,
      orbitalPeriodDays: 8.71,
      composition: 'Roughly equal parts rock and water ice',
      discoveryYear: 1787,
      discoveredBy: 'William Herschel',
    },
  },
  {
    id: 'oberon',
    name: 'Oberon',
    kind: 'moon',
    sort: 72,
    parent: 'uranus',
    summary: 'The outermost major moon of Uranus, Oberon is ancient, dark, and heavily cratered.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1523,
      massSolarMasses: 4.18e-8,
      surfaceGravityMs2: 0.346,
      orbitalPeriodDays: 13.46,
      composition: 'Rock and water ice',
      discoveryYear: 1787,
      discoveredBy: 'William Herschel',
    },
  },
  {
    id: 'ariel',
    name: 'Ariel',
    kind: 'moon',
    sort: 73,
    parent: 'uranus',
    summary: 'The brightest of Uranus’s major moons, Ariel has valleys and fault scarps suggesting past tectonic activity.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1158,
      massSolarMasses: 1.75e-8,
      surfaceGravityMs2: 0.269,
      orbitalPeriodDays: 2.52,
      composition: 'Ice and rock with a possible subsurface ocean',
      discoveryYear: 1851,
      discoveredBy: 'William Lassell',
    },
  },
  {
    id: 'umbriel',
    name: 'Umbriel',
    kind: 'moon',
    sort: 74,
    parent: 'uranus',
    summary: 'The darkest of Uranus’s five major moons, Umbriel is heavily cratered and geologically quiet.',
    facts: {
      classification: 'Major moon',
      diameterKm: 1169,
      massSolarMasses: 1.72e-8,
      surfaceGravityMs2: 0.234,
      orbitalPeriodDays: 4.14,
      composition: 'Water ice and rock',
      discoveryYear: 1851,
      discoveredBy: 'William Lassell',
    },
  },
  {
    id: 'miranda',
    name: 'Miranda',
    kind: 'moon',
    sort: 75,
    parent: 'uranus',
    summary:
      'A small, fractured moon of Uranus with extreme terrain including Verona Rupes, one of the tallest cliffs known.',
    facts: {
      classification: 'Major moon',
      diameterKm: 471,
      massSolarMasses: 8.3e-9,
      surfaceGravityMs2: 0.079,
      orbitalPeriodDays: 1.41,
      composition: 'Ice and rock, possibly reassembled after a giant impact',
      discoveryYear: 1948,
      discoveredBy: 'Gerard Kuiper',
    },
  },
  {
    id: 'neptune',
    name: 'Neptune',
    kind: 'planet',
    sort: 80,
    summary:
      'The windiest planet, Neptune is a deep blue ice giant with a Great Dark Spot and a major moon, Triton, in a retrograde orbit.',
    facts: {
      classification: 'Ice giant',
      diameterKm: 49244,
      massSolarMasses: 5.151e-5,
      surfaceGravityMs2: 11.15,
      orbitalDistanceAu: 30.07,
      orbitalPeriodDays: 60190,
      rotationPeriodHours: 16.11,
      axialTiltDegrees: 28.32,
      knownMoonCount: 16,
      atmosphere: 'Hydrogen, helium, and methane',
      composition: 'Ices and rock with a superionic water mantle possible',
    },
  },
  {
    id: 'triton',
    name: 'Triton',
    kind: 'moon',
    sort: 81,
    parent: 'neptune',
    summary:
      'Neptune’s largest moon, Triton orbits backward and has geysers of nitrogen ice on its frozen surface.',
    facts: {
      classification: 'Major moon',
      diameterKm: 2707,
      massSolarMasses: 2.45e-8,
      surfaceGravityMs2: 0.779,
      orbitalPeriodDays: -5.88,
      atmosphere: 'Thin nitrogen with possible seasonal hazes',
      composition: 'Rock and frozen nitrogen with a subsurface ocean possible',
      discoveryYear: 1846,
      discoveredBy: 'William Lassell',
    },
  },
]

const ndjsonPath = join(__dirname, 'planets-and-moons.ndjson')
const ndjson = bodies.map((b) => JSON.stringify(doc(b))).join('\n')
writeFileSync(ndjsonPath, `${ndjson}\n`)

console.log(`Importing ${bodies.length} documents…`)
const studioRoot = join(__dirname, '..')
const tempDir = mkdtempSync(join(tmpdir(), 'sanity-seed-'))

try {
  for (const body of bodies) {
    const payload = doc(body)
    const file = join(tempDir, `${body.id}.json`)
    writeFileSync(file, JSON.stringify(payload, null, 2))
    execSync(`npx sanity documents create "${file}" --replace`, {
      cwd: studioRoot,
      stdio: 'pipe',
    })
    console.log(`  ✓ ${body.name}`)
  }
} finally {
  rmSync(tempDir, {recursive: true, force: true})
}

console.log('Import complete.')
