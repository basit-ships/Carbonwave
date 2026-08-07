import { useState } from 'react'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | submitted
  const [values, setValues] = useState({ name: '', email: '', company: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // NOTE: no backend is wired up. Replace this handler with a call to
    // your form endpoint (Formspree, a serverless function, your CRM, etc).
    setStatus('submitted')
  }

  if (status === 'submitted') {
    return (
      <div className={styles.success} role="status">
        <h3>Message sent</h3>
        <p>Thanks, {values.name.split(' ')[0] || 'there'} — we'll be in touch within one business day.</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
        />
      </label>

      <button type="submit" className={styles.submit}>
        Send message
      </button>
    </form>
  )
}
