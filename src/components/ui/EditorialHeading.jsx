import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Editorial word-by-word masked reveal matching SpotlightRevealHero.
 * Each word rises smoothly out of its own overflow-hidden crop when in view.
 */
export default function EditorialHeading({
  as = 'h2',
  text,
  accentText = '',
  accentClassName = 'text-gradient-cn',
  className = '',
  style,
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as] || motion.h2;
  const words = text ? text.split(' ').filter(Boolean) : [];
  const accentWords = accentText ? accentText.split(' ').filter(Boolean) : [];

  return (
    <Tag
      className={className}
      style={style}
      aria-label={[text, accentText].filter(Boolean).join(' ')}
    >
      {words.map((word, i) => (
        <span
          key={`w-${i}`}
          className="inline-block overflow-hidden align-top"
          style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}
        >
          <motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reduceMotion ? 0 : 0.72,
              delay: reduceMotion ? 0 : delay + i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 || accentWords.length > 0 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}

      {accentWords.map((word, i) => (
        <span
          key={`a-${i}`}
          className="inline-block overflow-hidden align-top"
          style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}
        >
          <motion.span
            className={`inline-block ${accentClassName}`}
            initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reduceMotion ? 0 : 0.72,
              delay: reduceMotion ? 0 : delay + (words.length + i) * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < accentWords.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
