import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NovaCV',
    short_name: 'NovaCV',
    description: 'Turn your work history into a clean CV and cover letters.',
    start_url: '/',
    display: 'standalone',
    background_color: '#efe8da',
    theme_color: '#14213d',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
