import { createClient } from '@sanity/client';

const client = createClient({
  projectId: 'dbscf9i7',
  dataset: 'production',
  apiVersion: '2026-12-22',
  useCdn: true,
  perspective: 'published',
});

export default client;
