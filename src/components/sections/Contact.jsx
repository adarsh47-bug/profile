import { useRef, useState } from 'react';
import { Section } from '../ui';
import { profileData } from '../../data';
import { getContactInfo, EMAILJS_CONFIG } from '../../constants';
import ProfileLinks from '../common/ProfileLinks';

const initialForm = { from_name: '', from_email: '', message: '' };

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const contactInfo = getContactInfo(profileData);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: '' }));
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (formData.from_name.trim().length < 2) nextErrors.from_name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.from_email)) nextErrors.from_email = 'Please enter a valid email address.';
    if (formData.message.trim().length < 10) nextErrors.message = 'Please write a message of at least 10 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please check the fields above.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    if (!EMAILJS_CONFIG.serviceId || !EMAILJS_CONFIG.templateId || !EMAILJS_CONFIG.publicKey) {
      const subject = encodeURIComponent('Portfolio Contact: New Message');
      const body = encodeURIComponent(`Name: ${formData.from_name}\nEmail: ${formData.from_email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
      setStatus({ type: 'info', message: 'Opening your email client…' });
      setIsSubmitting(false);
      return;
    }

    const form = formRef.current;
    const hiddenInputs = [
      ['to_name', profileData.name],
      ['reply_to', formData.from_email],
      ['sent_time', new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })],
    ].map(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
      return input;
    });

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form,
        EMAILJS_CONFIG.publicKey,
      );
      setStatus({ type: 'success', message: 'Your note is on its way. Thank you for writing.' });
      setFormData(initialForm);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({ type: 'error', message: 'The message could not be sent. Please try again or email me directly.' });
    } finally {
      hiddenInputs.forEach((input) => input.remove());
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" title="A good place to begin" subtitle="Have a question, a thoughtful idea, or a project in mind? I’d be glad to hear from you.">
      <div className="contact-layout">
        <div>
          <p className="contact-note">The simplest way to reach me is by email. You can also find me around the web.</p>
          <a className="contact-email" href={`mailto:${profileData.email}`}>{profileData.email}</a>
          {contactInfo.filter((item) => item.label !== 'Email').map((item) => (
            <p className="contact-note" key={item.label}>{item.label}: {item.value}</p>
          ))}
          <ProfileLinks />
        </div>
        <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-fields">
            <div>
              <label htmlFor="from_name">Your name</label>
              <input id="from_name" name="from_name" value={formData.from_name} onChange={handleChange} autoComplete="name" required />
              {errors.from_name && <p className="form-error">{errors.from_name}</p>}
            </div>
            <div>
              <label htmlFor="from_email">Email address</label>
              <input id="from_email" name="from_email" type="email" value={formData.from_email} onChange={handleChange} autoComplete="email" required />
              {errors.from_email && <p className="form-error">{errors.from_email}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} required />
            {errors.message && <p className="form-error">{errors.message}</p>}
          </div>
          <button type="submit" className="form-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send a note'}
          </button>
          {status.message && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
        </form>
      </div>
    </Section>
  );
}
