/**
 * Dynamic Main Club Site & Apply Portal URL Resolvers
 */
export const getMainSiteUrl = () => {
  if (typeof window === 'undefined') {
    return 'https://thecodelabs.org';
  }

  if (import.meta.env && import.meta.env.VITE_MAIN_SITE_URL) {
    return import.meta.env.VITE_MAIN_SITE_URL;
  }

  const hostname = window.location.hostname;
  const protocol = window.location.protocol || 'https:';

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'https://thecodelabs.org';
  }

  if (/^(speed|apply)\./i.test(hostname)) {
    return `${protocol}//${hostname.replace(/^(speed|apply)\./i, '')}`;
  }

  return 'https://thecodelabs.org';
};

export const getApplyUrl = () => {
  if (import.meta.env && import.meta.env.VITE_APPLY_URL) {
    return import.meta.env.VITE_APPLY_URL;
  }

  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol || 'https:';
    if (hostname.startsWith('speed.')) {
      return `${protocol}//${hostname.replace(/^speed\./, 'apply.')}`;
    }
  }

  return 'https://apply.thecodelabs.org';
};
