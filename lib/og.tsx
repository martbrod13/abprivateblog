import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';
import { doctorFullName } from '@/lib/content/doctor';

// Wspólny wygląd obrazków do podglądu linków (Facebook, Messenger, WhatsApp, LinkedIn…).

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

/** Pobiera krój z Google Fonts tylko z potrzebnymi znakami (wraz z polskimi). */
async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const res = await fetch(match[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

interface OgOptions {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
}

export async function renderOg({ eyebrow, title, subtitle, accent = '#1f5e5b' }: OgOptions) {
  const footer = `${doctorFullName} · pulmonolog i internista`;
  const allText = `${eyebrow}${title}${subtitle ?? ''}${footer}${site.name}`;
  const [serif, sans] = await Promise.all([
    loadGoogleFont('Fraunces', 500, allText),
    loadGoogleFont('Inter', 600, allText),
  ]);

  const fonts: { name: string; data: ArrayBuffer; weight: 500 | 600; style: 'normal' }[] = [];
  if (serif) fonts.push({ name: 'Fraunces', data: serif, weight: 500, style: 'normal' });
  if (sans) fonts.push({ name: 'Inter', data: sans, weight: 600, style: 'normal' });

  const titleSize = title.length > 60 ? 58 : title.length > 36 ? 70 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #faf6ef 0%, #f1e8da 100%)',
          fontFamily: sans ? 'Inter' : 'sans-serif',
          color: '#1d2a2f',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ display: 'flex', width: 14, height: 26, borderRadius: 8, background: '#ffffff' }} />
            <div style={{ display: 'flex', width: 14, height: 26, borderRadius: 8, background: '#8fd3c9' }} />
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: accent }}>{site.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: accent,
              marginBottom: 18,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: serif ? 'Fraunces' : 'serif',
              fontSize: titleSize,
              lineHeight: 1.08,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', fontSize: 30, color: '#5f6d72', marginTop: 22, maxWidth: 980 }}>{subtitle}</div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#5f6d72' }}>
          <div style={{ display: 'flex' }}>{footer}</div>
          <div style={{ display: 'flex', height: 10, width: 220, borderRadius: 10, background: accent }} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
