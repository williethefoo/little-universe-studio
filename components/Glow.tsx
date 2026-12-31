import { useId } from 'react';
export default function Glow({ src, color, rim, size, alt = '' }: { src: string; color: string; rim?: string; size: number; alt?: string }) {
  const id = useId().replace(/:/g, '');
  const layer = (c: string, blur: number, n: string) => (<>
    <feGaussianBlur in="SourceAlpha" stdDeviation={blur} result={`b${n}`} />
    <feFlood floodColor={c} floodOpacity=".75" />
    <feComposite in2={`b${n}`} operator="in" result={n} />
  </>);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt} style={{ overflow: 'visible', flex: 'none' }}>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        {layer(color, 5, 'a')}{layer(rim ?? color, 2, 'c')}
        <feMerge><feMergeNode in="a" /><feMergeNode in="c" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <image href={src} width="100" height="100" filter={`url(#${id})`} />
    </svg>
  );
}
