import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'n8n',
  title: 'n8n',
  license: 'Sustainable Use License',
  packageRepo: 'https://github.com/Start9Labs/n8n-startos',
  upstreamRepo: 'https://github.com/n8n-io/n8n',
  marketingUrl: 'https://n8n.io',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'startos'],
  images: {
    n8n: {
      source: {
        // System and bundled CA stores exclude emSign ECC Root CA - G3.
        dockerTag:
          'n8nio/n8n:3.7.9@sha256:99c1425f3661ec39acabcb81d0155957a928e4b56a484c29cf15272bb1153bdc',
      },
      arch: ['x86_64', 'aarch64'],
    },
    // Serves the Webhooks interface: forwards the production webhook routes to
    // n8n and nothing else. Pinned to the digest of the 1.30.9-alpine OCI index
    // so an upstream re-tag cannot change what this port serves.
    'webhooks-proxy': {
      source: {
        dockerTag:
          'nginx:1.30.9-alpine@sha256:83cc137be6094da4a311e2882a048eb15d463ff06250f4c05dd611d27468bdce',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
