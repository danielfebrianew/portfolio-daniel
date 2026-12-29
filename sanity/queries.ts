import {defineQuery} from 'next-sanity'

export const resumeQuery = defineQuery(`
  *[_id == "resume" && _type == "resume"][0].pdf.asset->{
    url, mimeType
  }
`)

export const experienceQuery = defineQuery(`
  *[_id == "experience" && _type == "experience"][0]{
    jobs[]{
      "id": _key, company, location, role, type, startDate, endDate, current, summary, highlights, stack
    },
    education{school, degree, startYear, year, gpa}
  }
`)

export const featuredProjectsQuery = defineQuery(`
  *[_type == "project" && featured == true && archived != true]
  | order(sortOrder asc, title asc) {
    _id,
    "slug": slug.current,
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

export const componentCatalogQuery = defineQuery(`
  *[_type == "uiComponent" && defined(slug.current) && defined(source)]
    | order(sortOrder asc, title asc) {
      "slug": slug.current, title, category, description
    }
`)

export const componentQuery = defineQuery(`
  *[_type == "uiComponent" && slug.current == $slug && defined(source)][0] {
    "slug": slug.current, title, category, description, source, requirements,
    "screenshot": previewImage.asset->{
      url, "width": metadata.dimensions.width, "height": metadata.dimensions.height
    },
    "alt": previewImage.alt
  }
`)
