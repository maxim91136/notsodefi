// Test stand-in for next/image: a plain <img> with the same props that matter for markup.
import { createElement } from 'react';

export default function Image({ src, alt, width, height, className, priority: _priority, ...rest }) {
  const url = typeof src === 'object' && src ? src.src : src;
  return createElement('img', { src: url, alt, width, height, className, ...rest });
}
