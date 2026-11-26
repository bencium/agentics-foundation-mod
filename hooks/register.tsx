import type { EngineInterface, Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'
import { SPACE_SOUND } from './sound.js'
import { openWorksForMe, PANE_COMMAND, registerWorksForMe } from './works-for-me.js'

// Agentics Foundation orange on near-black, cream words as on agentics.org.
const ORANGE = '#e25a3c'
const CREAM = '#f5efe6'

const { theme, problems } = makeColors({
  label: 'Agentics Foundation',
  only: 'dark',
  roles: { accent: ORANGE, danger: '#e5484d', success: '#4fb27c', warning: '#f0a43a', pro: '#b48cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050505',
        'surface-1': '#0d0c0b',
        'surface-2': '#141210',
        'surface-3': '#1a1715',
        'text-primary': CREAM,
        'text-secondary': '#cbc2b6',
        'text-muted': '#a09589',
      },
    },
  },
})

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22 },
  Heading: { fontFamily: ['sans'], fontWeight: 'bold', letterSpacing: 1, color: ORANGE },
  UserMessage: {
    color: CREAM,
    backgroundColor: '#1a0f0b',
    borderColor: ORANGE,
    borderWidth: 1,
    radius: 15,
    paddingX: 16,
    paddingY: 10,
  },
  AssistantMessage: {
    color: CREAM,
    backgroundColor: '#0b0a09f2',
    borderColor: '#2b211c',
    borderWidth: 1,
    radius: 4,
    padding: 16,
  },
  ToolUse: {
    color: CREAM,
    backgroundColor: '#100d0bf2',
    borderColor: '#e25a3c66',
    borderWidth: 1,
    radius: 4,
    paddingX: 8,
  },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'agentics-infinity', glass: { blur: 18, tint: '#050505', opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    await $.command.register({ name: PANE_COMMAND, description: 'Open the WORKS FOR ME side panel' })
    const set = await applyLook($)
    void openWorksForMe($)

    if (!set.isDrawn) {
      $.ui.status('∞ WORKS FOR ME')
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Shader, Svg } = $.ui.resolve(e)

    return (
      <Shader module="./infinity-field.ts">
        <Svg source={SCENE} alt="A field of small orange infinity signs floating on black" isInteractive />
      </Shader>
    )
  })

  registerWorksForMe(on)
}

// A build that doesn't take `sound` or `style` refuses the whole set, so step
// down to less rather than losing the look: full, then without sound, then
// colors and backdrop alone.
async function applyLook($: EngineInterface) {
  const attempts: ThemeSetArgs[] = [
    { ...BASE, style: STYLE, sound: SPACE_SOUND },
    { ...BASE, style: STYLE },
  ]

  for (const attempt of attempts) {
    try {
      return await $.theme.set(attempt)
    } catch (error) {
      $.ui.log(String(error))
    }
  }

  return await $.theme.set(BASE)
}
