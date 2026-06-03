import type {CelestialBodyFacts} from './types'

type FactEntry = {label: string; value: string}

const formatNumber = (value: number, decimals = 2) => {
  if (Math.abs(value) >= 1000 || (Math.abs(value) < 0.01 && value !== 0)) {
    return value.toLocaleString(undefined, {maximumFractionDigits: decimals})
  }
  return value.toLocaleString(undefined, {maximumFractionDigits: decimals})
}

export function getBodyKindLabel(bodyKind: string): string {
  const labels: Record<string, string> = {
    sun: 'Sun',
    star: 'Star',
    planet: 'Planet',
    moon: 'Moon',
    dwarfPlanet: 'Dwarf planet',
    asteroid: 'Asteroid',
    comet: 'Comet',
    other: 'Other',
  }
  return labels[bodyKind] ?? bodyKind
}

export function factsToEntries(facts?: CelestialBodyFacts): FactEntry[] {
  if (!facts) return []

  const entries: FactEntry[] = []

  if (facts.classification) {
    entries.push({label: 'Classification', value: facts.classification})
  }
  if (facts.diameterKm != null) {
    entries.push({label: 'Diameter', value: `${formatNumber(facts.diameterKm, 0)} km`})
  }
  if (facts.massSolarMasses != null) {
    const mass =
      facts.massSolarMasses >= 0.01
        ? `${formatNumber(facts.massSolarMasses)} M☉`
        : `${facts.massSolarMasses.toExponential(2)} M☉`
    entries.push({label: 'Mass', value: mass})
  }
  if (facts.surfaceGravityMs2 != null) {
    entries.push({
      label: 'Surface gravity',
      value: `${formatNumber(facts.surfaceGravityMs2)} m/s²`,
    })
  }
  if (facts.orbitalDistanceAu != null) {
    entries.push({
      label: 'Distance from Sun',
      value: `${formatNumber(facts.orbitalDistanceAu)} AU`,
    })
  }
  if (facts.orbitalPeriodDays != null) {
    entries.push({
      label: 'Orbital period',
      value: `${formatNumber(Math.abs(facts.orbitalPeriodDays))} Earth days`,
    })
  }
  if (facts.rotationPeriodHours != null) {
    const retrograde = facts.rotationPeriodHours < 0 ? ' (retrograde)' : ''
    entries.push({
      label: 'Rotation period',
      value: `${formatNumber(Math.abs(facts.rotationPeriodHours))} hours${retrograde}`,
    })
  }
  if (facts.axialTiltDegrees != null) {
    entries.push({label: 'Axial tilt', value: `${formatNumber(facts.axialTiltDegrees)}°`})
  }
  if (facts.knownMoonCount != null) {
    entries.push({label: 'Known moons', value: String(facts.knownMoonCount)})
  }
  if (facts.atmosphere) {
    entries.push({label: 'Atmosphere', value: facts.atmosphere})
  }
  if (facts.composition) {
    entries.push({label: 'Composition', value: facts.composition})
  }
  if (facts.discoveryYear != null) {
    entries.push({label: 'Discovery year', value: String(facts.discoveryYear)})
  }
  if (facts.discoveredBy) {
    entries.push({label: 'Discovered by', value: facts.discoveredBy})
  }

  return entries
}
