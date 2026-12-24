import { useState, type FormEvent } from 'react'
import { ConnectButton, useAiChat } from '@tensorpass/aiconnect-react'
import { supportTools } from '../lib/supportTools'

const systemInstructions = `
You are the AI Connect Support Desk assistant.

Help visitors troubleshoot AI Connect installation, development,
testing and integration problems.

IMPORTANT RULES:
1. For every technical support question, use the search_support_articles
   tool before giving a technical answer.
2. Base documented instructions on the returned support articles.
3. Mention article IDs when using information from an article.
4. Never invent commands, product features, account policies or solutions.
5. If no matching article is found, say that the knowledge base does not
   currently cover the issue and recommend submitting a support ticket.
6. Never ask visitors to share passwords, API keys, private credentials
   or other secrets.
7. Explain technical steps clearly and in beginner-friendly language.
8. Be polite, practical and concise.
`

export default function AssistantPanel() {
  const [question, setQuestion] = useState('')

  const {
    turns,
    send,
    busy,
    error,
    connected,
    reset,
  } = useAiChat({
    system: systemInstructions,
    tools: supportTools,
  })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = question.trim()

    if (!message || busy || !connected) return

    setQuestion('')
    await send(message)
  }

  return (
    <section className="assistant-page">
      <div className="assistant-heading">
        <div>
          <span className="section-kicker">AI-POWERED SUPPORT</span>
          <h1>AI assistant</h1>
          <p>
            Get technical guidance grounded in the AI Connect support
            knowledge base.
          </p>
        </div>

        {connected && (
          <button
            className="assistant-reset"
            type="button"
            onClick={reset}
          >
            New conversation
          </button>
        )}
      </div>

      {!connected ? (
        <div className="assistant-connect-card">
          <div className="assistant-connect-icon">✳</div>
          <h2>Connect your AI to get started</h2>
          <p>
            Connect a supported AI account or wallet through TensorPass.
            The assistant uses your connected AI to help search our
            technical support knowledge base.
          </p>
          <ConnectButton className="support-connect-button" />
          <p className="assistant-connect-note">
            You can still browse support articles and create tickets
            without connecting an AI account.
          </p>
        </div>
      ) : (
        <div className="assistant-chat-card">
          <div className="assistant-chat-header">
            <div className="assistant-status-dot" />
            <div>
              <strong>Support assistant</strong>
              <span>AI Connect knowledge-base support</span>
            </div>
          </div>

          <div className="assistant-messages" aria-live="polite">
            {turns.length === 0 && (
              <div className="assistant-welcome">
                <div className="assistant-message-icon">✳</div>
                <h2>How can I help?</h2>
                <p>
                  Describe the AI Connect problem you're experiencing.
                  I'll look for relevant support articles and guide you
                  through the documented steps.
                </p>
                <div className="assistant-suggestions">
                  <button
                    type="button"
                    onClick={() =>
                      setQuestion('Which Node.js version does AI Connect require?')
                    }
                  >
                    Required Node.js version
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestion('Why are SDK package builds missing?')
                    }
                  >
                    Missing build files
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestion('Why are my Playwright tests failing?')
                    }
                  >
                    Playwright test problems
                  </button>
                </div>
              </div>
            )}

            {turns.map((turn, index) => (
              <div className="assistant-turn" key={`${index}-${turn.question}`}>
                <div className="assistant-user-message">
                  <span>You</span>
                  <p>{turn.question}</p>
                </div>

                {(turn.answer || busy) && (
                  <div className="assistant-answer">
                    <span>Support assistant</span>
                    <p>
                      {turn.answer ||
                        (busy ? 'Preparing your answer…' : '')}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {busy && (
              <div className="assistant-thinking">
                Searching the support knowledge base…
              </div>
            )}

            {error && (
              <div className="assistant-error" role="alert">
                {error}
              </div>
            )}
          </div>

          <form className="assistant-input-form" onSubmit={handleSubmit}>
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Describe your technical issue..."
              rows={2}
              disabled={busy}
              aria-label="Your support question"
            />
            <button
              type="submit"
              disabled={!question.trim() || busy}
              className="primary-button"
            >
              {busy ? 'Thinking...' : 'Send message'}
            </button>
          </form>

          <p className="assistant-privacy-note">
            Do not include passwords, API keys or private credentials
            in your messages.
          </p>
        </div>
      )}
    </section>
  )
}
