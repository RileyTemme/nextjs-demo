import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPlugin } from '@/lib/data'
import VoteButton from './vote-button'

// Dynamic route, awaiting params, generateMetadata, and notFound follow the recipe detail page.
// Source: Sumit Saha, "Learn Next.js the Fast Way: Build a Recipe Sharing App in 10 Minutes" - https://dev.to/sumitsaha/learn-nextjs-15-the-fast-way-build-a-recipe-sharing-app-from-scratch-in-10-minutes-l68
// What I learned: params is a promise in this version, so it gets awaited before use.
export async function generateMetadata({ params }) {
  const { slug } = await params
  const plugin = await getPlugin(slug)
  return { title: plugin ? `${plugin.name} | Server Hub` : 'Plugin not found' }
}

async function PluginDetails({ params }) {
  const { slug } = await params
  const plugin = await getPlugin(slug)

  if (!plugin) notFound()

  return (
    <div>
      <h1>{plugin.name}</h1>
      <p>Category: {plugin.category}</p>
      <p>{plugin.description}</p>
      <VoteButton slug={plugin.slug} initialVotes={plugin.votes} />
    </div>
  )
}

// The Suspense wrapper around the awaited params is from the Fetching Data docs.
// Source: Next.js docs, Fetching Data - https://nextjs.org/docs/app/getting-started/fetching-data
// What I learned: awaiting params counts as request-time data, so it needs a Suspense boundary.
export default function PluginPage({ params }) {
  return (
    <div>
      <Link href="/plugins">← Back to plugins</Link>
      <Suspense fallback={<p>Loading plugin...</p>}>
        <PluginDetails params={params} />
      </Suspense>
    </div>
  )
}