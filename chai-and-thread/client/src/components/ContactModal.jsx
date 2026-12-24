import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

export default function ContactModal() {
  const { setOpenContact, openContact, setToast } = useApp();

  if (!openContact) return null;
  const [f, setF] = useState({ name: '', contact: '', orderId: '', message: '' });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr('');
    if (!f.name.trim()) return setErr('Please enter your name.');
    if (!f.contact.trim()) return setErr('Please enter your email or phone.');
    if (!/^\S+@\S+$/.test(f.contact) && !/^[6-9]\d{9}$/.test(f.contact)) {
      return setErr('Enter a valid email or 10-digit phone number.');
    }
    if (!f.message.trim()) return setErr('Please tell us how we can help.');
    setSent(true);
    setToast('Message sent — our team will reply within 2 hours ✓');
  };

  if (sent) {
    return (
      <>
        <button className="veyra-contact-backdrop" onClick={() => { setOpenContact(false); setSent(false); }} aria-label="Close" />
        <aside className="veyra-contact-modal" aria-label="Contact Veyra support">
          <div className="veyra-contact-head">
            <span className="veyra-contact-kicker">CONTACT VEYRA CARE</span>
            <h2 className="veyra-contact-title">Message Sent ✓</h2>
            <button onClick={() => { setOpenContact(false); setSent(false); }} aria-label="Close">×</button>
          </div>
          <div className="veyra-contact-sent">
            <div className="veyra-contact-sent-icon">✓</div>
            <h3>Thanks, {f.name.split(' ')[0] || 'there'}!</h3>
            <p>Your message has been received. Our support team will get back to you within 2 hours.</p>
            {f.orderId && <p className="veyra-contact-sent-ref">Reference: {f.orderId}</p>}
            <button className="veyra-contact-close-btn" onClick={() => { setOpenContact(false); setSent(false); }}>
              Back to support details
            </button>
          </div>
        </aside>
      </>
    );
  }

  return (
    <>
      <button className="veyra-contact-backdrop" onClick={() => setOpenContact(false)} aria-label="Close contact" />
      <aside className="veyra-contact-modal" aria-label="Contact Veyra support">
        <div className="veyra-contact-head">
          <span className="veyra-contact-kicker">CONTACT VEYRA CARE</span>
          <h2 className="veyra-contact-title">Contact Veyra Support</h2>
          <button onClick={() => setOpenContact(false)} aria-label="Close contact">×</button>
        </div>
        <form onSubmit={handleSubmit} className="veyra-contact-form">
          <div className="veyra-contact-field">
            <label>Full name</label>
            <input value={f.name} onChange={set('name')} placeholder="Your name" required />
          </div>
          <div className="veyra-contact-field">
            <label>Email or phone</label>
            <input value={f.contact} onChange={set('contact')} placeholder="name@email.com or 9876543210" required />
          </div>
          <div className="veyra-contact-field">
            <label>Order ID (optional)</label>
            <input value={f.orderId} onChange={set('orderId')} placeholder="e.g. VY-ABCD1234" />
          </div>
          <div className="veyra-contact-field">
            <label>Message</label>
            <textarea value={f.message} onChange={set('message')} rows="4" placeholder="How can we help you?" required />
          </div>
          {err && <div className="veyra-contact-err">{err}</div>}
          <button className="veyra-contact-submit" type="submit">Send Message</button>
        </form>

        <div className="veyra-contact-quick">
          <h4>Quick support</h4>
          <div className="veyra-contact-quick-items">
            <div className="veyra-contact-quick-item">
              <span className="veyra-contact-quick-icon">📧</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:care@veyra.com">care@veyra.com</a>
              </div>
            </div>
            <div className="veyra-contact-quick-item">
              <span className="veyra-contact-quick-icon">📱</span>
              <div>
                <strong>WhatsApp</strong>
                <a href="https://wa.me/911800123456" target="_blank" rel="noopener">+91 1800 123 456</a>
              </div>
            </div>
            <div className="veyra-contact-quick-item">
              <span className="veyra-contact-quick-icon">🕒</span>
              <div>
                <strong>Hours</strong>
                <span>Mon–Sat, 10 AM – 8 PM IST</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
