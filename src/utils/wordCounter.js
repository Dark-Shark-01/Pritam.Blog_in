export const countWords = (text = '') => text.trim() ? text.trim().split(/\s+/u).length : 0;
