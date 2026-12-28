import { createClient } from '@sanity/client';

const client = createClient({
  projectId: '6yb0i9jf',
  dataset: 'production',
  apiVersion: '2026-12-22',
  useCdn: true,
  perspective: 'published',
});

export default client;
