import { useEffect, useRef, useState } from 'react'
import { LuMessageCircle, LuSparkles, LuX, LuSend } from 'react-icons/lu'
import { useI18n } from '../i18n'

export default function Chatbot() {
  const { c, lang } = useI18n()
  const copy = c.chatbot
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', welcome: true }])
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [open, messages, sending])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', onKeyDown)
    return () => removeEventListener('keydown', onKeyDown)
  }, [])

  const ask = async (value) => {
    const question = value.trim().slice(0, 300)
    if (!question || sending) return

    setMessages((current) => [...current, { role: 'user', content: question }])
    setDraft('')
    setSending(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, lang }),
      })
      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        const content = payload.code === 'AI_NOT_CONFIGURED' ? copy.unavailable : (payload.error || copy.error)
        setMessages((current) => [...current, { role: 'assistant', content }])
        return
      }

      setMessages((current) => [...current, {
        role: 'assistant',
        content: payload.answer || copy.error,
        sources: Array.isArray(payload.sources) ? payload.sources : [],
      }])
    } catch {
      setMessages((current) => [...current, { role: 'assistant', content: copy.error }])
    } finally {
      setSending(false)
    }
  }

  const submit = (event) => {
    event.preventDefault()
    ask(draft)
  }

  return (
    <div className={`chatbot ${open ? 'is-open' : ''}`}>
      {open && (
        <section className="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title">
          <header className="chat-head">
            <span className="chat-brand" aria-hidden="true"><LuSparkles /></span>
            <div className="chat-head-copy">
              <h2 id="chat-title">{copy.title}</h2>
              <span>{copy.subtitle}</span>
            </div>
            <button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label={copy.close}>
              <LuX aria-hidden="true" />
            </button>
          </header>

          <div className="chat-messages" ref={listRef} aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                <p className="chat-bubble">{message.welcome ? copy.welcome : message.content}</p>
                {message.sources?.length > 0 && (
                  <p className="chat-sources"><span>{copy.sources}:</span> {message.sources.join(' · ')}</p>
                )}
              </div>
            ))}

            {messages.length === 1 && !sending && (
              <div className="chat-prompts" aria-label={copy.title}>
                {copy.prompts.map((prompt) => (
                  <button type="button" key={prompt} onClick={() => ask(prompt)}>{prompt}</button>
                ))}
              </div>
            )}

            {sending && (
              <div className="chat-message assistant" role="status" aria-label={copy.thinking}>
                <p className="chat-bubble chat-typing"><i /><i /><i /></p>
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="chat-question">{copy.placeholder}</label>
            <input
              ref={inputRef}
              id="chat-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={copy.placeholder}
              maxLength={300}
              disabled={sending}
              autoComplete="off"
            />
            <button type="submit" disabled={sending || !draft.trim()} aria-label={copy.send}>
              <LuSend aria-hidden="true" />
            </button>
          </form>
          <p className="chat-notice">{copy.notice}</p>
        </section>
      )}

      <button
        className="chat-launch"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
      >
        {open ? <LuX aria-hidden="true" /> : <LuMessageCircle aria-hidden="true" />}
        {!open && <span className="chat-launch-glow" aria-hidden="true" />}
      </button>
    </div>
  )
}
