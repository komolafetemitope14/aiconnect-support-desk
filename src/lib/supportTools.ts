import type { ToolSource } from '@tensorpass/aiconnect'
import { searchArticles } from './searchArticles'

export const supportTools: ToolSource = {
  async listTools() {
    return [
      {
        name: 'search_support_articles',
        title: 'Search support knowledge base',
        description:
          'Search the official support articles for documented answers to AI Connect technical questions. Use this before answering support questions.',
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'The technical issue or question to search for.',
            },
          },
          required: ['query'],
          additionalProperties: false,
        },
      },
    ]
  },

  async callTool(name, args) {
    if (name !== 'search_support_articles') {
      return JSON.stringify({ error: 'Unknown support tool.' })
    }

    const query = typeof args.query === 'string' ? args.query.trim() : ''

    if (!query) {
      return JSON.stringify({
        results: [],
        message: 'Please provide a search query.',
      })
    }

    const results = searchArticles(query)

    return JSON.stringify({
      results: results.map((article) => ({
        id: article.id,
        title: article.title,
        category: article.category,
        summary: article.summary,
        steps: article.steps,
      })),
      message: results.length
        ? 'Use these support articles to answer the visitor.'
        : 'No matching support articles were found. Do not invent a documented solution.',
    })
  },
}
