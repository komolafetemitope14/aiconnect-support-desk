import { articles, type SupportArticle } from '../data/articles'

const stopWords = new Set([
  'a', 'an', 'and', 'are', 'do', 'does', 'for', 'how',
  'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on',
  'or', 'the', 'to', 'what', 'when', 'where', 'which',
  'why', 'with', 'you', 'your',
])

export function searchArticles(query: string): SupportArticle[] {
  const normalizedQuery = query.toLowerCase().trim()

  if (!normalizedQuery) return []

  const terms = normalizedQuery
    .split(/[^a-z0-9]+/)
    .filter((term) => term.length > 1 && !stopWords.has(term))

  if (terms.length === 0) return []

  const results = articles.map((article) => {
    const title = article.title.toLowerCase()
    const summary = article.summary.toLowerCase()
    const keywords = article.keywords.map((word) => word.toLowerCase())
    const steps = article.steps.join(' ').toLowerCase()

    let score = 0
    let matchedTerms = 0

    for (const term of terms) {
      let termMatched = false

      if (title.includes(term)) {
        score += 5
        termMatched = true
      }

      if (summary.includes(term)) {
        score += 3
        termMatched = true
      }

      if (keywords.some((word) => word.includes(term))) {
        score += 4
        termMatched = true
      }

      if (steps.includes(term)) {
        score += 1
        termMatched = true
      }

      if (termMatched) matchedTerms++
    }

    const exactTitleMatch = title.includes(normalizedQuery)

    if (exactTitleMatch) score += 8

    return { article, score, matchedTerms, exactTitleMatch }
  })

  const minimumMatches = Math.min(2, terms.length)

  return results
    .filter(
      (result) =>
        result.exactTitleMatch ||
        result.matchedTerms >= minimumMatches,
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((result) => result.article)
}
