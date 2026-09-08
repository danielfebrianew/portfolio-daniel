function requiredEnv(name: 'NEXT_PUBLIC_SANITY_PROJECT_ID' | 'NEXT_PUBLIC_SANITY_DATASET') {
  const value = process.env[name]
  if (!value) {
    throw new Error(`${name} is missing. Copy .env.example to .env.local.`)
  }

  return value
}

export const projectId = requiredEnv('NEXT_PUBLIC_SANITY_PROJECT_ID')
export const dataset = requiredEnv('NEXT_PUBLIC_SANITY_DATASET')

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-09-08'
