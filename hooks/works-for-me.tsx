import type { EngineInterface, On } from 'claude-code'

// The side panel: WORKS FOR ME, big and orange on black, and nothing else.
// The desktop and mobile apps draw it as a picture so the letters can be
// large; the terminal and editors get the words as bold orange text.

export const PANE_ID = 'works-for-me'
export const PANE_TITLE = 'Works for me'
export const PANE_COMMAND = 'works-for-me'

const ORANGE = '#e25a3c'

const SIGN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" preserveAspectRatio="xMidYMid meet">
  <rect width="300" height="420" fill="#000000"/>
  <g font-family="Barlow Condensed, Arial Narrow, Helvetica Neue, sans-serif" font-stretch="condensed" font-weight="800" fill="${ORANGE}" text-anchor="middle" letter-spacing="2">
    <text x="150" y="150" font-size="118">WORKS</text>
    <text x="150" y="262" font-size="118">FOR</text>
    <text x="150" y="374" font-size="118">ME</text>
  </g>
</svg>`

export function openWorksForMe($: EngineInterface) {
  return $.ui.open({ id: PANE_ID, title: PANE_TITLE, backgroundColor: '#000000' })
}

export function registerWorksForMe(on: On) {
  on('command.run', { command: PANE_COMMAND }, async $ => {
    try {
      const opened = await openWorksForMe($)
      return { text: opened.isPlaced ? 'Works for me.' : `The panel could not open: ${opened.reason}` }
    } catch (error) {
      return { text: `The panel could not open: ${String(error)}` }
    }
  })

  on('ui.render', { component: 'Pane', requestId: PANE_ID }, ($, e) => {
    if (e.surface === 'desktop' || e.surface === 'mobile') {
      const { Svg } = $.ui.resolve(e)
      return <Svg source={SIGN} alt="WORKS FOR ME in big orange letters" />
    }

    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box flexDirection="column">
        <Text color={ORANGE} weight="bold">WORKS FOR ME</Text>
      </Box>
    )
  })
}
