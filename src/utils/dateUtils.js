export const formatDate = (date) => new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(date));
export const readingTime = (text = '') => `${Math.max(1, Math.ceil(text.trim().split(/\s+/u).filter(Boolean).length / 220))} min read`;
