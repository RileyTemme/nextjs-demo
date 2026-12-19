import { suggestPlugin } from '@/app/actions'

// A form with action={serverAction} follows the "Forms" example.
// Source: Next.js docs, Mutating Data - https://nextjs.org/docs/app/getting-started/mutating-data
// Sumit's add-recipe form was the inspiration for the fields, but it used an API route
// and this uses a Server Action instead.
// Source: Sumit Saha, "Learn Next.js the Fast Way: Build a Recipe Sharing App in 10 Minutes" - https://dev.to/sumitsaha/learn-nextjs-15-the-fast-way-build-a-recipe-sharing-app-from-scratch-in-10-minutes-l68
export default function SuggestPage() {
  return (
    <div>
      <h1>Suggest a Plugin</h1>
      <form action={suggestPlugin}>
        <label htmlFor="name">Plugin name</label>
        <input id="name" name="name" type="text" required maxLength={60} />

        <label htmlFor="category">Category</label>
        <select id="category" name="category">
          <option>Gameplay</option>
          <option>Building</option>
          <option>Performance</option>
          <option>World Gen</option>
          <option>Compatibility</option>
          <option>Other</option>
        </select>

        <label htmlFor="description">Why should we add it?</label>
        <textarea id="description" name="description" required maxLength={300} rows={4} />

        <button type="submit">Send suggestion</button>
      </form>
    </div>
  )
}