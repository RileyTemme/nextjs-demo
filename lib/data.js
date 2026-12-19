import { promises as fs } from 'fs'
import path from 'path'

// Data functions for the site. This follows the "With an ORM or database" example,
// except a JSON file stands in for the database. It uses fs, so it only runs on the server.
// Source: Next.js docs, Fetching Data - https://nextjs.org/docs/app/getting-started/fetching-data
// What I learned: put data access in plain async functions and call them from server components.

const file = path.join(process.cwd(), 'data', 'plugins.json')

export async function getPlugins() {
  const text = await fs.readFile(file, 'utf8')
  return JSON.parse(text)
}

export async function getPlugin(slug) {
  const plugins = await getPlugins()
  return plugins.find((p) => p.slug === slug)
}

const suggestionsFile = path.join(process.cwd(), 'data', 'suggestions.json')

async function savePlugins(plugins) {
  await fs.writeFile(file, JSON.stringify(plugins, null, 2))
}

export async function addVote(slug) {
  const plugins = await getPlugins()
  const plugin = plugins.find((p) => p.slug === slug)
  if (!plugin) return null
  plugin.votes += 1
  await savePlugins(plugins)
  return plugin.votes
}

export async function getSuggestions() {
  try {
    const text = await fs.readFile(suggestionsFile, 'utf8')
    return JSON.parse(text)
  } catch {
    return []
  }
}

export async function addSuggestion(suggestion) {
  const suggestions = await getSuggestions()
  suggestions.push(suggestion)
  await fs.writeFile(suggestionsFile, JSON.stringify(suggestions, null, 2))
}