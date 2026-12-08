'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Значения токенов читаются из живого CSS (getComputedStyle), а не вписаны
 * сюда: страница не может разойтись с `styles/tokens.css`. Шкала текста
 * и отступы меняются на 600 и 1024 — значения пересчитываются при ресайзе.
 */
function useTokens(names: readonly string[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const read = () => {
      const css = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(names.map((n) => [n, css.getPropertyValue(n).trim()])));
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [names]);
  return values;
}

export function Swatches({ names }: { names: readonly string[] }) {
  const v = useTokens(names);
  return (
    <ul className="ls-kit-swatches">
      {names.map((n) => (
        <li key={n}>
          <span className="ls-kit-swatch" style={{ background: `var(${n})` }} />
          <code>{n}</code>
          <span>{v[n]}</span>
        </li>
      ))}
    </ul>
  );
}

export function TypeScale({ names }: { names: readonly string[] }) {
  const v = useTokens(names);
  return (
    <ul className="ls-kit-type">
      {names.map((n) => (
        <li key={n}>
          <code>
            {n} · {v[n]}
          </code>
          <span style={{ fontSize: `var(${n})` }}>Печатаем тираж от&nbsp;тридцати штук</span>
        </li>
      ))}
    </ul>
  );
}

export function Sizes({ names }: { names: readonly string[] }) {
  // значение меряем по полоске: --side — формула от ширины окна, getPropertyValue отдал бы её текстом
  const list = useRef<HTMLUListElement>(null);
  const [px, setPx] = useState<number[]>([]);
  useEffect(() => {
    const read = () =>
      setPx(
        Array.from(list.current?.querySelectorAll('i') ?? [], (el) =>
          Math.round(el.getBoundingClientRect().width),
        ),
      );
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);
  return (
    <ul className="ls-kit-sizes" ref={list}>
      {names.map((n, i) => (
        <li key={n}>
          <code>{n}</code>
          <span>{px[i] !== undefined ? `${px[i]}px` : ''}</span>
          <i style={{ width: `var(${n})` }} />
        </li>
      ))}
    </ul>
  );
}
