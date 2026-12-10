import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'bedrock-fsb',
    compatibilityDate: '2026-10-23',
    domains: ['bedrock-fsb.retomc.dev'],
  },
});
