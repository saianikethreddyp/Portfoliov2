import { ImageResponse } from 'next/og';
import portfolioData from '@/data/portfolio.json';

export const alt = `${portfolioData.personal.name} portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const { name, titleLine1, titleLine2, titleLine3, titleLine4, currentRole } = portfolioData.personal;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#fdfdfd', color: '#111111' }}>
        <div style={{ display: 'flex', fontSize: 32, color: '#71717a' }}>{name}</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 72, lineHeight: 1.2 }}>
          <div style={{ display: 'flex' }}>{titleLine1}</div>
          <div style={{ display: 'flex', color: '#2f6bff' }}>{titleLine2}</div>
          <div style={{ display: 'flex' }}>
            {titleLine3}
            <span style={{ color: '#2f6bff', marginLeft: 20 }}>{titleLine4}</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#71717a' }}>{currentRole}</div>
      </div>
    ),
    size,
  );
}
