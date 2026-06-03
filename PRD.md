# Product Requirements Document: Solar System Content Experience

## Overview

Build a content-driven web application that presents facts and images about our solar system. Editorial content and media are managed in Sanity; the public site is built with an Astro template and renders content fetched from Sanity.

This document covers early planning requirements only, as scoped in the initial product outline and subsequent product decisions.

## Goals

- Deliver a web experience where visitors can explore our solar system through factual content and imagery.
- Separate content from presentation: authors manage solar-system content in Sanity; the Astro frontend consumes that content for display.
- Model content around a solar system concept, beginning with our own solar system (not other stellar systems or exoplanetary catalogs at this stage).

## Non-Goals (Current Phase)

The following are explicitly out of scope for this PRD unless added in a later revision:

- Multi-solar-system or comparative astronomy features beyond our solar system
- Dedicated detail pages per celestial body (all body content appears on a single solar system page)
- User accounts, personalization, or interactive simulations
- Detailed technical architecture, deployment, or implementation specifications
- Content migration, localization, or editorial workflow beyond basic content management needs

## Users

| User | Need |
|------|------|
| **Visitor** | Browse facts and images about our solar system on one solar system page |
| **Content author** | Create and update solar-system and per-body content and media in Sanity |

## Information Architecture

The public site exposes **one solar system page** that presents the solar system as a whole and all included celestial bodies. Visitors do not navigate to separate URLs per body; the single page aggregates and displays content for the system and each entry (Sun, planets, moons, and other modeled bodies).

## Content Backend (Sanity)

### Purpose

Sanity is the system of record for solar-system content, per-body entries, structured facts, and images used on the frontend.

### Content model

1. **Celestial body entries** — Each major member of our solar system is represented as its **own content entry** in Sanity. This includes, at minimum, the types of bodies needed to describe the system (e.g., **Sun**, **planets**, **moons**, and other bodies the editorial team chooses to include). Each entry is a distinct document (or equivalent first-class entity), not embedded-only fragments inside a single parent document.

2. **Solar system context** — The model must still support describing the solar system as a whole (e.g., system-level title, introduction, or ordering) so the one frontend page can frame the collection of body entries.

3. **Structured facts** — Factual information is stored as **structured fields** (typed, queryable values), not only as unstructured long-form text. Examples of fact categories may include physical measurements, orbital data, discovery information, and classification—specific field names and types are defined during schema design, but the requirement is structured data suitable for consistent display on the frontend.

4. **Images per body** — Each celestial body entry supports:
   - **Hero image** — A primary image used as the main visual for that body on the solar system page.
   - **Image gallery** — Additional images for that body, displayed as a gallery (or equivalent grouped presentation) on the same page.

5. **Authoring** — Content is created and updated through Sanity Studio (or equivalent Sanity authoring surface) without requiring code changes for routine content updates.

### Requirements summary

| Area | Requirement |
|------|-------------|
| Entities | Sun, planets, moons, and other bodies each have their own Sanity content entries |
| Facts | Structured fields per entry |
| Images | Hero image and image gallery per entry |
| Scope | Our solar system only |

## Frontend (Astro)

### Purpose

The public site is an Astro-based application that renders a **single solar system page** using content retrieved from Sanity.

### Requirements

1. **Template foundation** — The frontend is built on an Astro template as the starting point for the application shell, routing, and integration patterns.

2. **Single page** — The primary (and initial) visitor experience is one solar system page that loads system-level content and all celestial body entries from Sanity.

3. **Content consumption** — The page fetches solar-system and per-body content from Sanity and renders it in a coherent layout (e.g., system overview followed by sections or cards per body).

4. **Structured facts display** — Structured fact fields from Sanity are rendered in a consistent, readable format (labels, units, and values as appropriate).

5. **Images display** — For each body, the page displays the **hero image** and the **image gallery** sourced from Sanity.

6. **Content-driven** — Copy, facts, and images are driven by Sanity content rather than hardcoded static content, so updates in Sanity can be reflected on the site after publish/fetch.

## Experience (High Level)

On the solar system page, visitors:

- See an overview of our solar system (from system-level Sanity content).
- Browse **each celestial body** (Sun, planets, moons, etc.) with its **structured facts**, **hero image**, and **image gallery**.
- Learn through factual, structured data and supporting imagery without leaving the page.

## Assumptions

- “Our solar system” means the Sun, planets, moons, and other bodies conventionally included in the Solar System—not fictional or alternate solar systems.
- Which moons and minor bodies get entries is an editorial/schema decision, but the model supports one entry per included body.
- An Astro template suitable for Sanity integration will be selected or provided as part of implementation.
- A Sanity project (dataset, Studio, and schema) will be created and connected to the Astro frontend.
- Initial delivery prioritizes a coherent content model and a working single-page content-to-frontend pipeline over advanced features.

## Open Questions

These items may be clarified during schema design or a later PRD revision:

- Exact list of structured fact fields per body type (shared vs. type-specific fields)
- System-level Sanity document shape vs. referencing body entries
- Display order of bodies on the page (orbital order, manual sort field, etc.)
- Gallery presentation patterns (carousel, grid, lightbox) on the Astro page

## Success Criteria (Planning Phase)

This planning phase is successful when:

1. Stakeholders agree that Sanity will power content and Astro will power the public site.
2. The content model is agreed: per-body entries (Sun, planets, moons, etc.), structured facts, hero + gallery images, scoped to our solar system.
3. The information architecture is agreed: **one solar system page** aggregating all body content.
4. Core deliverables for the first implementation slice are understood: modeled content in Sanity, and an Astro frontend that renders structured facts, hero images, and galleries on that page.
