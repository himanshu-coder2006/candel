import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { apiRequest } from '../lib/api'

function ContactFormPage() {
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('loading')
    setFeedback('')

    const formData = new FormData(event.currentTarget)

    try {
      await apiRequest('/api/contact-messages', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          contact: formData.get('contact'),
          message: formData.get('message'),
        }),
      })

      event.currentTarget.reset()
      setStatus('success')
      setFeedback('Message sent. We will contact you soon.')
    } catch (error) {
      setStatus('error')
      setFeedback(error.message)
    }
  }

  return (
    <section className="contact-form-section inner-page page-view" id="contact-form">
      <SectionHeading eyebrow="Contact form" title="Plan your burger order" />
      <form className="contact-card contact-form standalone-contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" placeholder="Your name" required />
        </label>
        <label>
          Phone or email
          <input name="contact" placeholder="+91 99999 99999" required />
        </label>
        <label>
          Message
          <textarea name="message" placeholder="Table booking, party box, or combo details" required rows="5" />
        </label>
        <button className="primary-button" disabled={status === 'loading'} type="submit">
          {status === 'loading' ? 'Sending...' : 'Send message'}
        </button>
        {feedback && (
          <p className={status === 'error' ? 'form-error' : 'form-success'} role="status">
            {feedback}
          </p>
        )}
      </form>
    </section>
  )
}

export default ContactFormPage
