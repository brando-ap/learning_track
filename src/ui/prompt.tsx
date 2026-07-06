import { Fragment, type ReactNode } from 'react'

/** Render a prompt string, turning `backtick spans` into inline code. */
export function renderPrompt(text: string): ReactNode {
  return text.split(/(`[^`]*`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') && part.length >= 2 ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
