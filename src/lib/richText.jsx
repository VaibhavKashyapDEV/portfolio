// Tiny inline-markup helper used by the components to render text from src/content.js.
//
// Markup understood:
//   **text**  -> "strong" fragment (components decide how it looks)
//   *text*    -> "em" fragment
//   \n        -> line break
//
// No styling lives here: components pass the class names they want for each kind.
import { Fragment } from 'react';

const INLINE_RE = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;

/** Split one line into [{ text, kind: 'text' | 'strong' | 'em' }]. Whitespace is preserved. */
export function parseInline(text = '') {
  const segments = [];
  let last = 0;

  for (const match of text.matchAll(INLINE_RE)) {
    if (match.index > last) {
      segments.push({ text: text.slice(last, match.index), kind: 'text' });
    }
    if (match[1] !== undefined) {
      segments.push({ text: match[1], kind: 'strong' });
    } else {
      segments.push({ text: match[2], kind: 'em' });
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    segments.push({ text: text.slice(last), kind: 'text' });
  }

  return segments;
}

/** Split on "\n" and parse each line. */
export function parseLines(text = '') {
  return text.split('\n').map(parseInline);
}

/** One token per word, each carrying the kind of the segment it came from. */
export function parseWords(text = '') {
  const words = [];
  for (const segment of parseInline(text)) {
    for (const word of segment.text.split(/\s+/)) {
      if (word) words.push({ text: word, kind: segment.kind });
    }
  }
  return words;
}

/**
 * Render marked-up text. `classes` maps kind -> className, e.g.
 *   <RichText text="**Mobile App** *Developer*" classes={{ strong: 'font-bold', em: 'italic' }} />
 */
export function RichText({ text, classes = {} }) {
  return parseLines(text).map((segments, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {segments.map((segment, index) =>
        segment.kind === 'text' ? (
          <Fragment key={index}>{segment.text}</Fragment>
        ) : (
          <span key={index} className={classes[segment.kind]}>
            {segment.text}
          </span>
        )
      )}
    </Fragment>
  ));
}
