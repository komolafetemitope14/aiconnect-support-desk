import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { supportTools } from '../src/lib/supportTools'

describe('AI Connect support knowledge-base tool', () => {
  it('advertises the support article search tool', async () => {
    const tools = await supportTools.listTools()

    assert.equal(tools.length, 1)
    assert.equal(tools[0].name, 'search_support_articles')
    assert.equal(tools[0].annotations?.readOnlyHint, true)
  })

  it('returns relevant articles for a technical question', async () => {
    const result = await supportTools.callTool(
      'search_support_articles',
      { query: 'Which Node.js version is required?' },
    )

    const parsed = JSON.parse(result as string)

    assert.ok(parsed.results.length > 0)
    assert.ok(
      parsed.results.some(
        (article: { id: string }) => article.id === 'KB-001',
      ),
    )
  })

  it('handles an empty search query', async () => {
    const result = await supportTools.callTool(
      'search_support_articles',
      { query: '   ' },
    )

    const parsed = JSON.parse(result as string)

    assert.deepEqual(parsed.results, [])
    assert.equal(parsed.message, 'Please provide a search query.')
  })

  it('rejects an unknown tool name', async () => {
    const result = await supportTools.callTool(
      'delete_support_articles',
      {},
    )

    const parsed = JSON.parse(result as string)

    assert.equal(parsed.error, 'Unknown support tool.')
  })

  it('does not invent results for an unrelated question', async () => {
    const result = await supportTools.callTool(
      'search_support_articles',
      { query: 'How do I repair a car engine?' },
    )

    const parsed = JSON.parse(result as string)

    assert.deepEqual(parsed.results, [])
    assert.match(parsed.message, /No matching support articles/)
  })
})
