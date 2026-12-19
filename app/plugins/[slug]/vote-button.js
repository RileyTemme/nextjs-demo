'use client'

import { useState, useTransition } from 'react'
import { voteForPlugin } from '@/app/actions'

// Calling a Server Action from an onClick handler inside useTransition follows the "Event Handlers" example.
// Source: Next.js docs, Mutating Data - https://nextjs.org/docs/app/getting-started/mutating-data
// The useState and button setup is the like-button pattern from the Client Components docs.
// Source: Next.js docs, Server and Client Components - https://nextjs.org/docs/app/getting-started/server-and-client-components
// What I learned: useTransition gives an isPending flag so the button can be disabled while the action runs.
export default function VoteButton({ slug, initialVotes }) {
  const [votes, setVotes] = useState(initialVotes)
  const [isPending, startTransition] = useTransition()

  function handleVote() {
    startTransition(async () => {
      const updated = await voteForPlugin(slug)
      setVotes(updated)
    })
  }

  return (
    <button onClick={handleVote} disabled={isPending}>
      Vote ({votes})
    </button>
  )
}