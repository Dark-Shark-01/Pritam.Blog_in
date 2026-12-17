export function getYouTubeEmbed(url = '') {
  try { const u = new URL(url); let id = ''; if (u.hostname === 'youtu.be') id = u.pathname.slice(1); else if (['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)) { if (u.pathname === '/watch') id = u.searchParams.get('v') || ''; else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] || ''; } return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : ''; } catch { return ''; }
}
