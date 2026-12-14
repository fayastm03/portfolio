import { useState } from 'react'
import { Icon } from '../components/Icon'
import { profile } from '../data/portfolio'
import githubLogo from '../../assets/github.svg'
import whatsappLogo from '../../assets/whatsapp.svg'
import linkedinLogo from '../../assets/linkedin.svg'

export function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email address copied.')
    } catch {
      setStatus('Select the email address above to copy it.')
    }
  }
  return <footer className="contact" id="contact"><div className="section">
    <div className="contact-layout">
      <div className="contact-info">
        <h2>Get in touch<span>.</span></h2>
        <div className="contact-actions">
          <div className="email-row"><a href="#contact-name" aria-label={`Write to ${profile.email} using the contact form`}>{profile.email} <Icon name="northeast" /></a>
            <button onClick={copyEmail} className="copy-button" aria-label="Copy email address" title="Copy email address"><Icon name="copy" /></button>
          </div>
          <nav className="profile-links" aria-label="Contact and social links">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" title="Chat on WhatsApp">
              <img src={whatsappLogo} width="23" height="23" alt="Chat on WhatsApp" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" title="GitHub profile">
              <img src={githubLogo} width="23" height="23" alt="GitHub profile" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" title="LinkedIn profile">
              <img src={linkedinLogo} width="22" height="22" alt="LinkedIn profile" />
            </a>
          </nav>
        </div>
        <p role="status" className="copy-status">{status}</p>
      </div>
      <form className="contact-form" aria-label="Send a message" action={`https://formsubmit.co/${profile.email}`} method="post">
        <h3>Send a message</h3>
        <input type="hidden" name="_subject" value="New message from Fayas.dev" />
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
        <div className="contact-fields">
          <label>Your name<input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Your email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Message<textarea name="message" rows={3} required maxLength={5000} /></label>
        <button type="submit" className="button primary">Send message <Icon name="northeast" /></button>
      </form>
    </div>
    <div className="footer-links">
      <a href="#top" className="footer-brand">Fayas.dev</a>
      <a href={profile.resume} download>Résumé <Icon name="download" /></a>
    </div>
  </div></footer>
}
