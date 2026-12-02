import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const alt = `${siteConfig.name}, ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), 'public', 'images', 'avatar.png'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#1a1714',
          padding: '80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <div
            style={{
              fontSize: '32px',
              color: '#d9a441',
              fontWeight: 600,
              letterSpacing: '0.05em',
            }}
          >
            PRODUCT ENGINEERING
          </div>
        </div>
        <div
          style={{
            fontSize: '80px',
            fontWeight: 800,
            color: '#f5f0e8',
            lineHeight: 1.05,
            marginBottom: '24px',
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: '42px',
            color: '#a89b8a',
            fontWeight: 500,
          }}
        >
          {siteConfig.title}
        </div>
        <div
          style={{
            marginTop: '40px',
            fontSize: '28px',
            color: '#d9a441',
          }}
        >
          Node.js &amp; NestJS | React &amp; Next.js | TypeScript
        </div>
        <img
          src={`data:image/png;base64,${portrait.toString('base64')}`}
          alt={siteConfig.name}
          width={310}
          height={388}
          style={{
            position: 'absolute',
            top: 121,
            right: 80,
            objectFit: 'cover',
            borderRadius: 24,
          }}
        />
      </div>
    ),
    size,
  );
}
