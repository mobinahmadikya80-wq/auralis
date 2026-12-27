import React from 'react';
import { GlassButton } from '../liquid-glass/glass-button';

/**
 * Every button in the site renders through Liquid Glass UI's GlassButton
 * (WebGL2 lens). This wrapper only preserves each call site's own classes
 * and layout: coloured buttons become tinted glass (the glass takes the
 * background colour), the rest clear glass. Customisation is through
 * props/className only; the library files are copied verbatim.
 */
export type GlassBtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
};

export const GlassBtn: React.FC<GlassBtnProps> = ({ className = '', style, children, type = 'button', ref, ...props }) => {
  const cls = typeof className === 'string' ? className : '';
  const tinted = /(^|\s)(dark:|hover:|disabled:)*bg-(?!transparent)/.test(cls) || cls.includes('bg-gradient');
  const blocky = /(^|\s)(block|space-y-|text-right|text-left)/.test(cls) && !cls.includes('flex');
  const column = cls.includes('flex-col');
  const grid = /(^|\s)grid(\s|$)/.test(cls);
  return (
    <GlassButton
      {...(props as Record<string, unknown>)}
      ref={ref as never}
      type={type as 'button' | 'submit' | 'reset'}
      material={tinted ? 'tinted' : 'clear'}
      size="sm"
      className={cls}
      style={{
        height: 'auto',
        minHeight: 0,
        whiteSpace: 'normal',
        ...(blocky ? { display: 'block' as const } : {}),
        ...(column ? { flexDirection: 'column' as const } : {}),
        ...(grid ? { display: 'grid' as const } : {}),
        ...style,
      }}
    >
      {children}
    </GlassButton>
  );
};

export default GlassBtn;
