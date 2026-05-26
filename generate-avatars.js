const fs = require('fs');
const users = [
  { id: 'me', initials: 'MB', color: '#1d9bf0' },
  { id: 'elon', initials: 'CN', color: '#0f1419' },
  { id: 'nextjs', initials: 'DN', color: '#e0245e' },
  { id: 'gvanrossum', initials: 'QT', color: '#f45d22' },
  { id: 'vercel', initials: 'BO', color: '#17bf63' },
  { id: 'devpro', initials: 'RT', color: '#794bc4' }
];

users.forEach(u => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <rect width="100" height="100" fill="${u.color}" />
    <text x="50" y="50" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#ffffff" text-anchor="middle" dominant-baseline="central">
      ${u.initials}
    </text>
  </svg>`;
  fs.writeFileSync(`./public/avatar-${u.id}.svg`, svg);
});
console.log('Movie/News Avatars updated!');
