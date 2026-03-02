
'use client';

import Script from 'next/script';
import { useEffect } from 'react';

declare global {
  interface Window {
    instgrm?: any;
  }
}

interface InstagramEmbedProps {
  url: string;
}

export default function InstagramEmbed({ url }: InstagramEmbedProps) {
  const normalizedUrl = url.endsWith('/') ? url : `${url}/`;

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, [normalizedUrl]);

  return (
    <div className="w-full flex justify-center py-2 overflow-hidden">
      <div className="max-w-full w-full mx-auto">
        <blockquote
          className="instagram-media"
          data-instgrm-captioned
          data-instgrm-permalink={normalizedUrl}
          data-instgrm-version="14"
          style={{
            background: '#FFF',
            border: '0',
            borderRadius: '1.5rem',
            boxShadow: 'none',
            margin: '0',
            width: '100%',
            minWidth: '240px'
          }}
        >
          {/* O script do Instagram preencherá o conteúdo aqui */}
        </blockquote>
      </div>
      <Script 
        src="https://www.instagram.com/embed.js" 
        strategy="afterInteractive" 
      />
    </div>
  );
}
