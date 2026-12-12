import { useEffect, useState } from 'react'
import styles from './ContactForm.module.css'

const RECIPIENT_EMAIL = 'info@carbonwaveconsulting.com'
const EMPTY_VALUES = { name: '', email: '', company: '', message: '' }

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [values, setValues] = useState({ ...EMPTY_VALUES })
  const [submittedName, setSubmittedName] = useState('')

  useEffect(() => {
    if (status !== 'submitted') return

    const timeout = setTimeout(() => setStatus('idle'), 10000)
    return () => clearTimeout(timeout)
  }, [status])

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    const firstName = values.name.split(' ')[0] || 'there'

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          Accept: 'application/json',
        },
        body: new URLSearchParams({
          ...values,
          _subject: 'New website enquiry',
        }),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error('The form service did not accept the message.')
      }

      setSubmittedName(firstName)
      setValues({ ...EMPTY_VALUES })
      setStatus('submitted')
    } catch {
      setStatus('idle')
      setError(
        `We couldn't send your message. Please try again or email us directly at ${RECIPIENT_EMAIL}.`,
      )
    }
  }

  return (
    <>
      {status === 'submitted' && (
        <div className={styles.success} role="status">
          <h3>Message sent</h3>
          <p>
            Thanks, {submittedName} — we'll be in touch
            within one business day.
          </p>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Name</span>
            <input
              type="text"
              name="name"
              required
              value={values.name}
              onChange={handleChange}
              autoComplete="name"
              disabled={status === 'sending'}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Work email</span>
            <input
              type="email"
              name="email"
              required
              value={values.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={status === 'sending'}
            />
          </label>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>Company</span>
          <input
            type="text"
            name="company"
            value={values.company}
            onChange={handleChange}
            autoComplete="organization"
            disabled={status === 'sending'}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>What are you looking to solve?</span>
          <textarea
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={handleChange}
            disabled={status === 'sending'}
          />
        </label>

        {error && <p className={styles.error} role="alert">{error}</p>}

        <button type="submit" className={styles.submit} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </>
  )
}
