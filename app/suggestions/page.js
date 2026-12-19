import { Suspense } from 'react'
import { getSuggestions } from '@/lib/data'

async function Suggestions() {
  const suggestions = await getSuggestions()

  if (suggestions.length === 0) {
    return <p>No suggestions yet. Be the first!</p>
  }

  return (
    <ul>
      {[...suggestions].reverse().map((s) => (
        <li key={s.createdAt}>
          <strong>{s.name}</strong>
          <span>{s.category}</span>
          <p>{s.description}</p>
        </li>
      ))}
    </ul>
  )
}

// Suspense fallback pattern: show a loading message while the async component fetches.
// Source: Next.js docs, Fetching Data - https://nextjs.org/docs/app/getting-started/fetching-data
// What I learned: the fallback shows instantly and the real list streams in when ready.
export default function SuggestionsPage() {
  return (
    <div>
      <h1>Suggestions</h1>
      <Suspense fallback={<p>Loading suggestions...</p>}>
        <Suggestions />
      </Suspense>
    </div>
  )
}