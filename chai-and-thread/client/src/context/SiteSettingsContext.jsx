import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext();
export const useSiteSettings = () => useContext(Ctx);

const defaults = {
  announcement: 'Free shipping on orders above ₹999',
  announcementActive: true,
  branding: {
    name: 'Veyra',
    tagline: 'Everyday things, considered properly.',
    logo: '',
    favicon: '',
  },
  hero: {
    kicker: 'THE VEYRA EDIT',
    title: 'Objects with a point of view.',
    subtitle: 'Thoughtful tech, home essentials and small upgrades for your everyday.',
    buttonText: 'Explore the edit',
    link: '/',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2000&q=90',
  },
  about: {
    title: 'Everyday products, considered properly.',
    text: 'We look for useful details, honest value and things you will be glad to keep around. No noise. Just a better way to shop the everyday.',
  },
  footer: {
    phone: '1800 123 456',
    whatsapp: '',
    email: 'care@veyra.com',
    address: '[Your Address]',
    instagram: '',
    youtube: '',
    x: '',
    copyright: '© 2026 Veyra. All rights reserved.',
  },
  colors: {
    primary: '#121212',
    accent: '#F5B301',
    background: '#FDF6E4',
    text: '#1E1E1E',
  },
};

const merge = (base, override) => ({ ...base, ...(override || {}) });

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(defaults);

  const refresh = () => fetch(`${import.meta.env.VITE_API_URL}/api/site-settings`)
    .then((res) => res.json())
    .then((data) => setSettings({
      ...defaults,
      ...data,
      branding: merge(defaults.branding, data.branding),
      hero: merge(defaults.hero, data.hero),
      about: merge(defaults.about, data.about),
      footer: merge(defaults.footer, data.footer),
      colors: merge(defaults.colors, data.colors),
    }))
    .catch(() => {});

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const colors = settings.colors || {};
    root.style.setProperty('--accent-gold', colors.accent || defaults.colors.accent);
    root.style.setProperty('--bg-dark', colors.primary || defaults.colors.primary);
    root.style.setProperty('--bg-light', colors.background || defaults.colors.background);

    if (settings.branding?.name) {
      document.title = `${settings.branding.name} — Everyday, considered`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', settings.branding.tagline || '');
    }

    if (settings.branding?.favicon) {
      let link = document.querySelector('link[rel="icon"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = settings.branding.favicon;
    }
  }, [settings]);

  return <Ctx.Provider value={{ ...settings, refresh }}>{children}</Ctx.Provider>;
}