import {defineQuery} from 'next-sanity'

export const featuredProjectsQuery = defineQuery(`
  *[_type == "project" && featured == true && archived != true]
  | order(sortOrder asc, title asc) {
    _id,
    title,
    subtitle,
    oneLiner,
    role,
    type,
    tech,
    featured,
    problem,
    solution,
    impact,
    highlights,
    images[]{
      _key,
      alt,
      asset,
      crop,
      hotspot
    }
  }
`)
