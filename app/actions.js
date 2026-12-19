'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { addVote, addSuggestion } from '@/lib/data'

// 'use server' file with Server Actions, FormData handling, revalidatePath, and redirect.
// Source: Next.js docs, Mutating Data - https://nextjs.org/docs/app/getting-started/mutating-data
// What I learned: actions run on the server, and revalidatePath refreshes the cached page after a change.
export async function voteForPlugin(slug) {
  const votes = await addVote(slug)
  revalidatePath(`/plugins/${slug}`)
  return votes
}

export async function suggestPlugin(formData) {
  const name = String(formData.get('name') || '').trim()
  const category = String(formData.get('category') || '').trim()
  const description = String(formData.get('description') || '').trim()

  // Why the server re-checks input: the browser's required/maxLength attributes are only a convenience.
  // Server Actions are exposed as endpoints, so someone can send a POST request directly and skip the form.
  // Always validate on the server, because actions can be called directly
  if (!name || !description) return

  await addSuggestion({
    name: name.slice(0, 60),
    category: category.slice(0, 30) || 'Other',
    description: description.slice(0, 300),
    createdAt: new Date().toISOString(),
  })

  revalidatePath('/suggestions')
  redirect('/suggestions')
}