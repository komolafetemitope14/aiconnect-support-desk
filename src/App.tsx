
import { lazy, Suspense, useMemo, useState, type FormEvent } from 'react'
import { articles, type SupportArticle } from './data/articles'
import { searchArticles } from './lib/searchArticles'
import {
  createTicket,
  getTickets,
  type SupportTicket,
  type TicketPriority,
} from './lib/ticketStorage'
import './App.css'

const categories = [
  {
    name: 'Installation',
    icon: '↓',
    description: 'Get AI Connect installed and configured.',
    detail: 'Setup, requirements and configuration',
  },
  {
    name: 'Build errors',
    icon: '⌘',
    description: 'Resolve package and build problems.',
    detail: 'Workspace builds and dependencies',
  },
  {
    name: 'Development server',
    icon: '⌁',
    description: 'Troubleshoot local development.',
    detail: 'Vite, ports and local environments',
  },
  {
    name: 'Testing',
    icon: '✓',
    description: 'Get your automated tests running.',
    detail: 'Playwright and test environments',
  },
  {
    name: 'Account and integration',
    icon: '◎',
    description: 'Get help connecting and integrating.',
    detail: 'Connections and integration issues',
  },
]

const navigation = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'knowledge', label: 'Knowledge base', icon: '▤' },
  { id: 'tickets', label: 'My tickets', icon: '▧' },
  { id: 'assistant', label: 'AI assistant', icon: '✳' },
] as const

type View = (typeof navigation)[number]['id']
type ArticleFeedback = 'helpful' | 'not-helpful'

const AIExperience = lazy(() => import('./components/AIExperience'))

const emptyTicketForm = {
  subject: '',
  category: 'Installation',
  priority: 'Normal' as TicketPriority,
  description: '',
}

function formatTicketDate(date: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date))
}

function App() {
  const [activeView, setActiveView] = useState<View>('home')
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<SupportArticle | null>(null)
  const [articleFeedback, setArticleFeedback] = useState<ArticleFeedback | null>(null)

  const [tickets, setTickets] = useState<SupportTicket[]>(
    () => getTickets(window.localStorage)
  )
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [showTicketForm, setShowTicketForm] = useState(false)
  const [ticketForm, setTicketForm] = useState(emptyTicketForm)
  const [ticketError, setTicketError] = useState('')
  const [ticketSuccess, setTicketSuccess] = useState('')

  const visibleArticles = useMemo(() => {
    const matches = query.trim() ? searchArticles(query) : articles

    return activeCategory
      ? matches.filter((article) => article.category === activeCategory)
      : matches
  }, [query, activeCategory])

  const resetArticleView = () => {
    setSelectedArticle(null)
    setArticleFeedback(null)
  }

  const goHome = () => {
    setActiveView('home')
    setQuery('')
    setActiveCategory(null)
    resetArticleView()
    setSelectedTicket(null)
    setShowTicketForm(false)
    setTicketError('')
    setTicketSuccess('')
  }

  const openCategory = (category: string) => {
    setActiveCategory(category)
    setQuery('')
    resetArticleView()
    setActiveView('knowledge')
  }

  const openKnowledgeBase = () => {
    setActiveCategory(null)
    setQuery('')
    resetArticleView()
    setActiveView('knowledge')
  }

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setActiveCategory(null)
    resetArticleView()
    setActiveView('knowledge')
  }

  const openPopularSearch = (term: string) => {
    setQuery(term)
    setActiveCategory(null)
    resetArticleView()
    setActiveView('knowledge')
  }

  const openTickets = () => {
    setActiveView('tickets')
    resetArticleView()
    setSelectedTicket(null)
    setShowTicketForm(false)
    setTicketError('')
    setTicketSuccess('')
  }

  const startNewTicket = () => {
    setActiveView('tickets')
    resetArticleView()
    setSelectedTicket(null)
    setShowTicketForm(true)
    setTicketForm(emptyTicketForm)
    setTicketError('')
    setTicketSuccess('')
  }

  const submitTicket = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTicketError('')
    setTicketSuccess('')

    try {
      const ticket = createTicket(ticketForm, window.localStorage)

      setTickets((current) => [ticket, ...current])
      setSelectedTicket(ticket)
      setShowTicketForm(false)
      setTicketForm(emptyTicketForm)
      setTicketSuccess('Your support request has been saved successfully.')
    } catch (error) {
      setTicketError(
        error instanceof Error
          ? error.message
          : 'Unable to save your ticket. Please try again.'
      )
    }
  }

  const renderArticleList = (items: SupportArticle[]) => (
    <div className="article-list">
      {items.length > 0 ? (
        items.map((article) => (
          <button
            className="article-card"
            key={article.id}
            onClick={() => {
              setSelectedArticle(article)
              setArticleFeedback(null)
            }}
            type="button"
          >
            <div className="article-card-top">
              <span className="article-id">{article.id}</span>
              <span className="article-arrow" aria-hidden="true">↗</span>
            </div>
            <span className="article-category">{article.category}</span>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <span className="read-link">
              Read article <span aria-hidden="true">→</span>
            </span>
          </button>
        ))
      ) : (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">⌕</div>
          <h3>No matching articles found</h3>
          <p>Try another search term or clear the selected category.</p>
          <button
            className="text-button"
            onClick={() => {
              setQuery('')
              setActiveCategory(null)
            }}
            type="button"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  )

  const currentPage = selectedArticle
    ? 'Article'
    : selectedTicket
      ? 'Ticket details'
      : showTicketForm
        ? 'New support request'
        : navigation.find((item) => item.id === activeView)?.label

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button
          className="brand"
          onClick={goHome}
          type="button"
          aria-label="Go to support desk home"
        >
          <span className="brand-mark">A</span>
          <span className="brand-copy">
            <strong>Connect Desk</strong>
            <small>AI Connect support</small>
          </span>
        </button>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              className={`nav-item ${activeView === item.id ? 'active' : ''}`}
              key={item.id}
              onClick={() => {
                if (item.id === 'tickets') {
                  openTickets()
                  return
                }

                setActiveView(item.id)
                resetArticleView()
                setSelectedTicket(null)
                setShowTicketForm(false)
                setTicketError('')
                setTicketSuccess('')

                if (item.id !== 'knowledge') {
                  setActiveCategory(null)
                  setQuery('')
                }
              }}
              type="button"
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
              {item.id === 'tickets' && tickets.length > 0 && (
                <span className="ticket-count">{tickets.length}</span>
              )}
              {item.id === 'assistant' && <span className="nav-tag">AI</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-divider" />
        <div className="sidebar-label">QUICK LINKS</div>

        <button className="quick-link" onClick={openKnowledgeBase} type="button">
          <span aria-hidden="true">▤</span> All help articles
        </button>
        <button
          className="quick-link"
          onClick={() => openCategory('Installation')}
          type="button"
        >
          <span aria-hidden="true">↓</span> Installation guide
        </button>
        <button className="quick-link" onClick={startNewTicket} type="button">
          <span aria-hidden="true">＋</span> Submit a ticket
        </button>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-card-icon" aria-hidden="true">✦</span>
            <strong>Need a hand?</strong>
            <p>Search our guides or ask the AI assistant for help with a technical issue.</p>
            <button onClick={openKnowledgeBase} type="button">
              Browse help articles →
            </button>
          </div>
          <div className="sidebar-footer">
            <span className="status-dot" />
            Support resources available
          </div>
          <div className="sidebar-version">
            Portfolio project · Built with AI Connect
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Support workspace</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{currentPage}</strong>
          </div>
          <div className="topbar-right">
            <span className="online-indicator">
              <span /> Help centre online
            </span>
            <div className="avatar" aria-label="Support desk">CD</div>
          </div>
        </header>

        <div className="page-content">
          {selectedArticle ? (
            <section className="article-detail">
              <button
                className="back-link"
                onClick={() => {
                  setSelectedArticle(null)
                  setArticleFeedback(null)
                }}
                type="button"
              >
                ← Back to articles
              </button>

              <div className="detail-meta">
                <span className="article-id">{selectedArticle.id}</span>
                <span className="meta-dot">·</span>
                <span>{selectedArticle.category}</span>
              </div>

              <h1>{selectedArticle.title}</h1>
              <p className="detail-summary">{selectedArticle.summary}</p>

              <div className="detail-panel">
                <div className="detail-panel-heading">
                  <span className="detail-panel-icon">✓</span>
                  <div>
                    <h2>Step-by-step instructions</h2>
                    <p>Follow these steps to troubleshoot the issue.</p>
                  </div>
                </div>
                <ol className="steps-list">
                  {selectedArticle.steps.map((step, index) => (
                    <li key={`${selectedArticle.id}-${index}`}>
                      <span className="step-number">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="article-feedback">
                <div>
                  <strong>Was this article helpful?</strong>
                  <p>Your feedback helps us improve our support resources.</p>
                </div>
                <span className="feedback-actions">
                  <button
                    className={articleFeedback === 'helpful' ? 'selected' : ''}
                    disabled={articleFeedback !== null}
                    onClick={() => setArticleFeedback('helpful')}
                    type="button"
                  >
                    {articleFeedback === 'helpful' ? 'Thanks for your feedback!' : 'Yes, helpful'}
                  </button>
                  <button
                    className={articleFeedback === 'not-helpful' ? 'selected' : ''}
                    disabled={articleFeedback !== null}
                    onClick={() => setArticleFeedback('not-helpful')}
                    type="button"
                  >
                    {articleFeedback === 'not-helpful' ? 'Feedback noted' : 'Not really'}
                  </button>
                </span>
              </div>

              <div className="article-next-step">
                <div>
                  <strong>Still need help?</strong>
                  <p>Open a support request with the details of the problem.</p>
                </div>
                <button className="primary-button" onClick={startNewTicket} type="button">
                  Submit a ticket →
                </button>
              </div>
            </section>
          ) : activeView === 'home' ? (
            <>
              <section className="welcome-section">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  AI CONNECT HELP CENTRE
                </div>
                <h1>Let's solve your next challenge.</h1>
                <p className="welcome-copy">
                  Find practical answers, troubleshoot technical issues, and get
                  more out of your AI Connect integration.
                </p>

                <form className="home-search-form" onSubmit={submitSearch}>
                  <label className="search-box">
                    <span className="search-icon" aria-hidden="true">⌕</span>
                    <input
                      aria-label="Search support articles"
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search for answers, guides, and troubleshooting..."
                      value={query}
                    />
                    <button className="search-submit" type="submit">
                      Search <span aria-hidden="true">→</span>
                    </button>
                  </label>
                </form>

                <div className="popular-searches">
                  <span>Popular searches:</span>
                  {['Node.js version', 'Build errors', 'Playwright'].map((term) => (
                    <button
                      key={term}
                      onClick={() => openPopularSearch(term)}
                      type="button"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="welcome-assist">
                  <span className="welcome-assist-icon" aria-hidden="true">✳</span>
                  <span>
                    <strong>Prefer to ask a question?</strong>
                    <small>Try the AI Connect assistant for guided technical help.</small>
                  </span>
                  <button
                    onClick={() => {
                      setActiveView('assistant')
                      setQuery('')
                      setActiveCategory(null)
                    }}
                    type="button"
                  >
                    Open assistant →
                  </button>
                </div>
              </section>

              <section className="content-section">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">BROWSE BY TOPIC</span>
                    <h2>What do you need help with?</h2>
                  </div>
                  <button className="view-all" onClick={openKnowledgeBase} type="button">
                    View all articles <span>→</span>
                  </button>
                </div>

                <div className="category-grid">
                  {categories.map((category) => (
                    <button
                      className="category-card"
                      key={category.name}
                      onClick={() => openCategory(category.name)}
                      type="button"
                    >
                      <span className="category-icon">{category.icon}</span>
                      <span className="category-card-title">{category.name}</span>
                      <span className="category-description">{category.description}</span>
                      <span className="category-detail">{category.detail}</span>
                      <span className="category-arrow" aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="content-section popular-section">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">GET STARTED</span>
                    <h2>Popular help articles</h2>
                  </div>
                  <button className="view-all" onClick={openKnowledgeBase} type="button">
                    Browse knowledge base <span>→</span>
                  </button>
                </div>
                {renderArticleList(articles.slice(0, 3))}
              </section>

              <section className="home-ticket-banner">
                <div className="home-ticket-icon" aria-hidden="true">↗</div>
                <div>
                  <span className="section-kicker">WE'RE HERE TO HELP</span>
                  <h2>Couldn't find what you were looking for?</h2>
                  <p>Send us the details using the support request form.</p>
                </div>
                <button className="primary-button" onClick={startNewTicket} type="button">
                  Create a support request →
                </button>
              </section>
            </>
          ) : activeView === 'knowledge' ? (
            <section className="knowledge-page">
              <div className="page-heading">
                <span className="section-kicker">SUPPORT RESOURCES</span>
                <h1>Knowledge base</h1>
                <p>Practical guides and troubleshooting steps for AI Connect.</p>
              </div>

              <label className="search-box knowledge-search">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <input
                  aria-label="Search knowledge base"
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setSelectedArticle(null)
                    setArticleFeedback(null)
                  }}
                  placeholder="Search articles..."
                  value={query}
                />
              </label>

              <div className="filter-row">
                <button
                  className={`filter-chip ${activeCategory === null ? 'selected' : ''}`}
                  onClick={() => setActiveCategory(null)}
                  type="button"
                >
                  All articles
                </button>
                {categories.map((category) => (
                  <button
                    className={`filter-chip ${activeCategory === category.name ? 'selected' : ''}`}
                    key={category.name}
                    onClick={() => setActiveCategory(
                      activeCategory === category.name ? null : category.name
                    )}
                    type="button"
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              <div className="results-heading">
                <h2>{activeCategory || (query ? 'Search results' : 'All help articles')}</h2>
                <span>
                  {visibleArticles.length} {visibleArticles.length === 1 ? 'article' : 'articles'}
                </span>
              </div>
              {renderArticleList(visibleArticles)}
            </section>
          ) : activeView === 'tickets' ? (
            <section className="tickets-page">
              {selectedTicket ? (
                <div className="ticket-detail-page">
                  <button
                    className="back-link"
                    onClick={() => {
                      setSelectedTicket(null)
                      setTicketSuccess('')
                    }}
                    type="button"
                  >
                    ← Back to my tickets
                  </button>

                  <div className="page-heading">
                    <span className="section-kicker">SUPPORT REQUEST</span>
                    <h1>{selectedTicket.subject}</h1>
                    <p>
                      Ticket reference: <strong>{selectedTicket.id}</strong>
                    </p>
                  </div>

                  {ticketSuccess && (
                    <div className="ticket-success" role="status">{ticketSuccess}</div>
                  )}

                  <div className="ticket-detail-card">
                    <div className="ticket-detail-top">
                      <span className="ticket-reference">{selectedTicket.id}</span>
                      <span className={`ticket-status status-${selectedTicket.status.toLowerCase().replaceAll(' ', '-')}`}>
                        {selectedTicket.status}
                      </span>
                    </div>

                    <div className="ticket-meta-grid">
                      <div>
                        <span>Category</span>
                        <strong>{selectedTicket.category}</strong>
                      </div>
                      <div>
                        <span>Priority</span>
                        <strong>{selectedTicket.priority}</strong>
                      </div>
                      <div>
                        <span>Submitted</span>
                        <strong>{formatTicketDate(selectedTicket.createdAt)}</strong>
                      </div>
                    </div>

                    <div className="ticket-description">
                      <h2>Issue description</h2>
                      <p>{selectedTicket.description}</p>
                    </div>

                    <p className="ticket-demo-note">
                      This portfolio demo saves requests in this browser. It does not
                      send them to a live support team.
                    </p>
                  </div>
                </div>
              ) : showTicketForm ? (
                <div className="new-ticket-page">
                  <button
                    className="back-link"
                    onClick={() => {
                      setShowTicketForm(false)
                      setTicketError('')
                    }}
                    type="button"
                  >
                    ← Back to my tickets
                  </button>

                  <div className="page-heading">
                    <span className="section-kicker">CONTACT SUPPORT</span>
                    <h1>Submit a support request</h1>
                    <p>
                      Tell us what you're experiencing. Include enough detail to
                      help diagnose the issue.
                    </p>
                  </div>

                  <form className="ticket-form" onSubmit={submitTicket}>
                    <label className="ticket-field">
                      <span>Subject <strong>*</strong></span>
                      <input
                        required
                        maxLength={120}
                        placeholder="Briefly describe the issue"
                        value={ticketForm.subject}
                        onChange={(event) => setTicketForm({
                          ...ticketForm,
                          subject: event.target.value,
                        })}
                      />
                    </label>

                    <div className="ticket-form-row">
                      <label className="ticket-field">
                        <span>Category</span>
                        <select
                          value={ticketForm.category}
                          onChange={(event) => setTicketForm({
                            ...ticketForm,
                            category: event.target.value,
                          })}
                        >
                          {categories.map((category) => (
                            <option key={category.name} value={category.name}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="ticket-field">
                        <span>Priority</span>
                        <select
                          value={ticketForm.priority}
                          onChange={(event) => setTicketForm({
                            ...ticketForm,
                            priority: event.target.value as TicketPriority,
                          })}
                        >
                          <option value="Low">Low</option>
                          <option value="Normal">Normal</option>
                          <option value="High">High</option>
                        </select>
                      </label>
                    </div>

                    <label className="ticket-field">
                      <span>Describe the problem <strong>*</strong></span>
                      <textarea
                        required
                        minLength={10}
                        maxLength={3000}
                        rows={7}
                        placeholder="What were you trying to do? What happened? Include any error message, but do not include passwords, API keys, or other secrets."
                        value={ticketForm.description}
                        onChange={(event) => setTicketForm({
                          ...ticketForm,
                          description: event.target.value,
                        })}
                      />
                      <small>
                        At least 10 characters. Please remove passwords and private credentials.
                      </small>
                    </label>

                    {ticketError && (
                      <div className="ticket-error" role="alert">{ticketError}</div>
                    )}

                    <div className="ticket-form-actions">
                      <button
                        className="secondary-button"
                        onClick={() => {
                          setShowTicketForm(false)
                          setTicketError('')
                        }}
                        type="button"
                      >
                        Cancel
                      </button>
                      <button className="primary-button" type="submit">
                        Submit request →
                      </button>
                    </div>

                    <p className="ticket-demo-note">
                      Demo notice: your request is stored locally in this browser,
                      not transmitted to TensorPass.
                    </p>
                  </form>
                </div>
              ) : (
                <div className="ticket-list-page">
                  <div className="page-heading ticket-list-heading">
                    <div>
                      <span className="section-kicker">SUPPORT REQUESTS</span>
                      <h1>My tickets</h1>
                      <p>
                        View and keep track of support requests created in this browser.
                      </p>
                    </div>
                    <button className="primary-button" onClick={startNewTicket} type="button">
                      ＋ New ticket
                    </button>
                  </div>

                  {tickets.length > 0 ? (
                    <div className="ticket-list">
                      {tickets.map((ticket) => (
                        <button
                          className="ticket-list-item"
                          key={ticket.id}
                          onClick={() => {
                            setSelectedTicket(ticket)
                            setTicketSuccess('')
                          }}
                          type="button"
                        >
                          <span className="ticket-list-icon">▧</span>
                          <span className="ticket-list-main">
                            <strong>{ticket.subject}</strong>
                            <small>
                              {ticket.id} · {ticket.category} · {formatTicketDate(ticket.createdAt)}
                            </small>
                          </span>
                          <span className={`ticket-status status-${ticket.status.toLowerCase().replaceAll(' ', '-')}`}>
                            {ticket.status}
                          </span>
                          <span className="ticket-list-arrow" aria-hidden="true">→</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="ticket-empty-state">
                      <span className="placeholder-icon">▧</span>
                      <h2>No support tickets yet</h2>
                      <p>
                        If you need help with an issue, submit a request and it will appear here.
                      </p>
                      <button
                        className="primary-button"
                        onClick={startNewTicket}
                        type="button"
                      >
                        Submit your first ticket →
                      </button>
                    </div>
                  )}

                  <p className="ticket-demo-note">
                    These are local demo records. A production support desk would
                    connect this page to a secure server.
                  </p>
                </div>
              )}
            </section>
          ) : (
            <Suspense fallback={<div className="assistant-loading">Loading AI assistant...</div>}>
              <AIExperience />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
