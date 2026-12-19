import { Suspense } from 'react'
import { getPlugins } from '@/lib/data'
import PluginList from './plugin-list'

// Async server component that fetches data. The inner component is wrapped in Suspense
// so the page can stream in. Cache Components requires this for data fetched at request time.
// Source: Next.js docs, Fetching Data (streaming with Suspense) - https://nextjs.org/docs/app/getting-started/fetching-data
// What I learned: the slow part goes in its own component so the heading shows right away.
async function Plugins() {
  const plugins = await getPlugins()
  return <PluginList plugins={plugins} />
}

export default function PluginsPage() {
  return (
    <div>
      <h1>Plugins</h1>
      <Suspense fallback={<p>Loading plugins...</p>}>
        <Plugins />
      </Suspense>
    </div>
  )
}