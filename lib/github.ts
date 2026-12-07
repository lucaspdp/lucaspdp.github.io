import snapshot from '@/content/github.json'

const USER = 'lucaspdp'
const FEATURED = 'zoeirometro'

export type GithubData = {
  since: number
  followers: number
  stars: number
  languages: { name: string; share: number }[]
}

async function api<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status} em ${path}`)
  return res.json()
}

// Roda só no build. Se a API estiver fora ou o limite estourar, o site sobe
// com o último retrato salvo em content/github.json.
export async function getGithubData(): Promise<GithubData> {
  try {
    const [user, repo, bytes] = await Promise.all([
      api<{ created_at: string; followers: number }>(`/users/${USER}`),
      api<{ stargazers_count: number }>(`/repos/${USER}/${FEATURED}`),
      api<Record<string, number>>(`/repos/${USER}/${FEATURED}/languages`),
    ])

    const total = Object.values(bytes).reduce((sum, n) => sum + n, 0)
    const languages = Object.entries(bytes)
      .map(([name, n]) => ({ name, share: Math.round((n / total) * 100) }))
      .sort((a, b) => b.share - a.share)

    return {
      since: new Date(user.created_at).getFullYear(),
      followers: user.followers,
      stars: repo.stargazers_count,
      languages,
    }
  } catch (err) {
    console.warn('[github] usando o retrato salvo:', (err as Error).message)
    return snapshot
  }
}
