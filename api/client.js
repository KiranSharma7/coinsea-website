const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const SITE_URL = import.meta.env.VITE_SITE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export async function getPosts(page = 1, limit = 70) {
  const separator = SITE_URL.includes('?') ? '&' : '?';
  const API_URL = `${BASE_URL}${SITE_URL}${separator}page=${page}&limit=${limit}`;

  const res = await fetch(API_URL, {
    headers: {
      'x-api-key': API_KEY
    }
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}`);
  }

  const data = await res.json();
  return data;
}

export async function getArticle(slug) {
  const API_URL = `${BASE_URL}/${slug}${SITE_URL}`;

  const res = await fetch(API_URL, {
    headers: {
      'x-api-key': API_KEY
    }
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}`);
  }

  const data = await res.json();
  return data;
}

export async function submitContactForm(formData) {
  const CONTACT_API_URL = `https://api.coinsae.com/api/v1/contact${SITE_URL}`;

  const res = await fetch(CONTACT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY
    },
    body: JSON.stringify(formData)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || `Error ${res.status}`);
  }

  const data = await res.json();
  return data;
}
