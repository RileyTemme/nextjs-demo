'use client'

import { useState } from 'react'
import Link from 'next/link'

// 'use client' makes this a Client Component (needed for useState and onChange),
// and the plugin data comes in as props from the server component.
// Source: Next.js docs, Server and Client Components - https://nextjs.org/docs/app/getting-started/server-and-client-components
// What I learned: keep the client boundary small and pass server data down as props.
export default function PluginList({ plugins }) {
  const [query, setQuery] = useState('')

  // The search/filter logic is my own code.
  const filtered = plugins.filter((plugin) =>
    `${plugin.name} ${plugin.category}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search plugins..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {filtered.map((plugin) => (
          <li key={plugin.slug}>
            <Link href={`/plugins/${plugin.slug}`}>{plugin.name}</Link>
            <span> ({plugin.category})</span>
            <p>{plugin.description}</p>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && <p>No plugins match that search.</p>}
    </div>
  )
}