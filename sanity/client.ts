import 'server-only'

import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from './env'

const config = {
  projectId,
  dataset,
  apiVersion,
  perspective: 'published',
} as const

export const client = createClient({
  ...config,
  useCdn: true,
  // readPublished handles failover instead of retrying the same host.
  maxRetries: 0,
})

// Downloads always look up the latest file directly, with normal SDK retries.
export const resumeClient = createClient({...config, useCdn: false})
