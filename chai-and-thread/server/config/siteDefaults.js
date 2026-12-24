module.exports = {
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

module.exports.mergeSettings = (data) => ({
  ...module.exports,
  ...data,
  branding: merge(module.exports.branding, data.branding),
  hero: merge(module.exports.hero, data.hero),
  about: merge(module.exports.about, data.about),
  footer: merge(module.exports.footer, data.footer),
  colors: merge(module.exports.colors, data.colors),
});