import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/preact'
import { InfoNote } from '~/components/InfoNote'

afterEach(cleanup)

/**
 * A short explanation behind an "i". A pointer shows it on hover (CSS); a
 * finger or a keyboard has no hover, so the button itself opens and closes
 * it, and anything else on the page closes it again.
 */

const LABEL = 'Median and average ticket'
const TEXT = 'The median is the middle trade; the average is the total over the count.'

/**
 * A touch, dispatched as the browser does. jsdom has no `onpointerdown`, and
 * the preact helper then renames the event, so it is fired by hand.
 */
const touch = (element: Element) =>
  fireEvent(element, new Event('pointerdown', { bubbles: true }))

function draw() {
  const view = render(
    <div>
      <InfoNote label={LABEL} text={TEXT} />
      <p>elsewhere</p>
    </div>,
  )
  const button = view.getByRole('button', { name: LABEL })
  return { ...view, button }
}

describe('InfoNote', () => {
  test('is a button named for what it explains, described by its note', () => {
    // Arrange / Act
    const { button, container } = draw()

    // Assert
    const id = button.getAttribute('aria-describedby')
    expect(id).toBeTruthy()
    expect(container.querySelector(`#${id}`)?.textContent).toBe(TEXT)
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })

  test('opens on a tap and closes on a second one', () => {
    const { button } = draw()

    fireEvent.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')

    fireEvent.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })

  test('closes when the reader touches anything else, and not on its own note', () => {
    const { button, getByText } = draw()
    fireEvent.click(button)

    touch(getByText(TEXT))
    expect(button.getAttribute('aria-expanded')).toBe('true')

    touch(getByText('elsewhere'))
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })

  test('closes on Escape', () => {
    const { button } = draw()
    fireEvent.click(button)

    fireEvent.keyDown(button, { key: 'Escape' })

    expect(button.getAttribute('aria-expanded')).toBe('false')
  })
})
