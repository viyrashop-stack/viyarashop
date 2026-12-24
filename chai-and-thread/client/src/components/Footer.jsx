import { useSiteSettings } from '../context/SiteSettingsContext.jsx';

export default function Footer() {
  const settings = useSiteSettings();
  const f = settings.footer;

  return (
    <footer className="veyra-footer">
      <div className="footer-brand footer-column">
        <a className="footer-logo" href="/" aria-label="Veyra home">
          <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true" focusable="false"><path d="M4 5h6l8 17 8-17h6L18 32 4 5Z" fill="#F5B301"/><path d="M12 5h5l3 7-2 4-6-11Z" fill="#FFE29A"/></svg>
          <span>{settings.branding.name}</span>
        </a>
        <p>{settings.branding.tagline}</p>
        <div className="footer-contact">
          <span>Phone: <a href={`tel:${f.phone.replace(/\s/g, '')}`}>{f.phone}</a></span>
          <span>Email: <a href={`mailto:${f.email}`}>{f.email}</a></span>
          <span>Address: {f.address}</span>
        </div>
        <form className="footer-newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="footer-email">Stay in the Veyra edit</label>
          <div className="footer-email-control"><input id="footer-email" type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit" aria-label="Subscribe">→</button></div>
        </form>
        <div className="footer-socials" aria-label="Veyra social links">
          <a href={f.instagram || '#instagram'} aria-label="Instagram"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a>
          <a href={f.youtube || '#youtube'} aria-label="YouTube"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M21 8.3a2.7 2.7 0 0 0-1.9-1.9C17.4 6 12 6 12 6s-5.4 0-7.1.4A2.7 2.7 0 0 0 3 8.3 28 28 0 0 0 2.6 12c0 1.3.1 2.6.4 3.7a2.7 2.7 0 0 0 1.9 1.9C6.6 18 12 18 12 18s5.4 0 7.1-.4a2.7 2.7 0 0 0 1.9-1.9c.3-1.1.4-2.4.4-3.7s-.1-2.6-.4-3.7Z"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/></svg></a>
          <a href={f.x || '#x'} aria-label="X / Twitter"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 4h4.2l3.1 4.5L16.2 4H19l-5.3 6.2L20 20h-4.2l-3.5-5-4.3 5H5l5.4-6.7L5 4Zm3.1 1.7 7.9 12.6h1.1L9.2 5.7H8.1Z" fill="currentColor" stroke="none"/></svg></a>
        </div>
      </div>

      <div className="footer-column"><h3>Shop by Category</h3><a href="/?category=Electronics">Analogue Watch</a><a href="/?category=Electronics">Drones</a><a href="/?category=Electronics">Smartwatch</a><a href="/?category=Electronics">Gimbal</a><a href="/?category=Electronics">Projectors</a><a href="/?category=Mobiles">Phones</a><a href="/?category=Electronics">Tablet</a><a href="/?category=Electronics">Gaming Console</a><a href="/?category=Electronics">Cameras</a></div>
      <div className="footer-column"><h3>Customer Care</h3><a href="/orders">Track Order</a><a href="#shipping-policy">Shipping Policy</a><a href="#return-refund-policy">Return &amp; Refund Policy</a><a href="#warranty-support">Warranty &amp; Support</a><a href="#contact-us">Contact Us</a></div>
      <div className="footer-column"><h3>Company</h3><a href="#about-veyra">About Veyra</a><a href="#our-story">Our Story</a><a href="#why-choose-us">Why Choose Us</a><a href="#careers">Careers</a><a href="#press-media">Press &amp; Media</a></div>
      <div className="footer-column"><h3>Legal &amp; Quick Links</h3><a href="#privacy-policy">Privacy Policy</a><a href="#terms-of-service">Terms of Service</a><a href="#cookie-policy">Cookie Policy</a><a href="#faqs">FAQs</a></div>

      <div className="footer-bottom"><span>{f.copyright}</span><div className="payment-badges" aria-label="Accepted payment methods"><span title="Visa">VISA</span><span title="Mastercard">MASTERCARD</span><span title="UPI">UPI</span><span title="RuPay">RuPay</span><span title="American Express">AMEX</span></div></div>
    </footer>
  );
}
