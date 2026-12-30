import 'server-only'

import type {Project} from '@/data/projects'
import {readPublished} from './read'
import {client} from './client'
import {urlFor} from './image'
import {featuredProjectsQuery} from './queries'

export async function getFeaturedProjects(): Promise<Project[] | undefined> {
  const projects = await readPublished('projects', options =>
    client.fetch(featuredProjectsQuery, {}, {...options, next: {revalidate: 60}}),
  )

  return projects?.map((project) => ({
    id: project.slug || project._id,
    title: project.title,
    subtitle: project.subtitle,
    oneLiner: project.oneLiner,
    role: project.role,
    type: project.type,
    tech: project.tech,
    featured: Boolean(project.featured),
    problem: project.problem,
    solution: project.solution,
    impact: project.impact,
    highlights: project.highlights,
    images: project.images.flatMap((image) =>
      image.asset
        ? [
            {
              src: urlFor({asset: image.asset, crop: image.crop || undefined, hotspot: image.hotspot || undefined})
                .width(1600)
                .fit('max')
                .auto('format')
                .url(),
              alt: image.alt,
            },
          ]
        : [],
    ),
  }))
}
