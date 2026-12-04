import { useLayoutEffect, useRef, useState } from 'preact/hooks'

/**
 * A short explanation behind an "i", for a term a reader may not know.
 *
 * A pointer opens it on hover, through CSS and only where the device can
 * hover. A finger or a keyboard has no hover, so the button itself opens and
 * closes it, and a touch anywhere else or Escape closes it again. The note
 * is in the page all along and describes the button, so a screen reader
 * hears it without opening anything.
 */

let sequence = 0

export function InfoNote(props: { readonly label: string; readonly text: string }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLSpanElement>(null)
  const [id] = useState(() => `info-${++sequence}`)

  useLayoutEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  return (
    <span class="b-info" data-open={open} ref={root}>
      <button
        type="button"
        class="b-info-mark"
        aria-label={props.label}
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        <span aria-hidden="true">ℹ️</span>
      </button>
      <span class="b-info-note" id={id} role="tooltip">
        {props.text}
      </span>
    </span>
  )
}
