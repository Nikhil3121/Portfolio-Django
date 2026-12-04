// Live GitHub numbers for the Activity section, fetched straight from the
// public GitHub API in the visitor's browser (no backend needed).
//
// The unauthenticated limit is 60 requests/hour per visitor IP and one page
// view costs 2, so the result is also kept in sessionStorage for an hour to
// make reloads free.

import { profile } from '../data/profile'

const USER = profile.social.github.username
const CACHE_KEY = `gh-stats:v1:${USER}`
const CACHE_TTL_MS = 60 * 60 * 1000

// Repos that exist on the profile but shouldn't be shown as "recent work".
const HIDDEN_REPOS = new Set(['test', USER.toLowerCase()])

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const { at, data } = JSON.parse(raw)
    return Date.now() - at < CACHE_TTL_MS ? data : null
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  } catch {
    // Private mode or storage full; the stats still render, just uncached.
  }
}

async function getJson(url, signal) {
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  return res.json()
}

export async function fetchGitHubStats(signal) {
  const cached = readCache()
  if (cached) return cached

  const [user, repoList] = await Promise.all([
    getJson(`https://api.github.com/users/${USER}`, signal),
    getJson(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed&type=owner`, signal),
  ])

  const repos = (Array.isArray(repoList) ? repoList : []).filter((r) => !r.fork)
  const yearAgo = Date.now() - 365 * 86_400_000

  const counts = {}
  for (const r of repos) {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
  }
  const classified = Object.values(counts).reduce((a, b) => a + b, 0)
  const languages = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / classified) * 100) }))

  const created = user.created_at ? new Date(user.created_at).getTime() : null

  const data = {
    public_repos: user.public_repos ?? repos.length,
    account_age_years: created ? Math.max(1, Math.floor((Date.now() - created) / (365 * 86_400_000))) : null,
    active_last_year: repos.filter((r) => r.pushed_at && new Date(r.pushed_at).getTime() >= yearAgo).length,
    languages,
    recent_repos: repos
      .filter((r) => !HIDDEN_REPOS.has(r.name.toLowerCase()) && r.description)
      .slice(0, 5)
      .map((r) => ({
        name: r.name,
        language: r.language,
        html_url: r.html_url,
        pushed_at: r.pushed_at,
      })),
  }

  writeCache(data)
  return data
}
