import { expect, test } from 'claude-code/testing'

const BACKDROP = {
  plugin: 'agentics-foundation',
  component: 'Backdrop',
  requestId: 'backdrop',
  props: {
    scene: 'agentics-infinity',
    plugin: 'agentics-foundation',
    glass: { blur: 18, tint: '#050505', opacity: 0.55 },
    overrideColorScheme: 'dark',
  },
} as const

test('the session starts dark, orange, with the infinity scene and the styled rows', async ($, on) => {
  const sets: unknown[] = []
  on('theme.set', (_, e) => {
    sets.push(e)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('command.register', () => ({ value: { command: 'works-for-me' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(sets.length).toBe(1)
  const look = sets[0] as {
    overrideColorScheme: string
    backdrop: { scene: string }
    style: { UserMessage: { borderColor: string } }
    sound: { ambience: { layers: unknown[] }; cues: { done: unknown } }
  }
  expect(look.overrideColorScheme).toBe('dark')
  expect(look.backdrop.scene).toBe('agentics-infinity')
  expect(look.style.UserMessage.borderColor).toBe('#e25a3c')
  expect(look.sound.ambience.layers.length).toBe(4)
  expect(look.sound.cues.done === undefined).toBe(false)
})

test('the backdrop plays the infinity field, with no sign in it', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...BACKDROP, surface })
    const svg = (await ui.find({ type: 'Svg' })) as { props?: { source?: string } } | undefined
    const source = svg?.props?.source ?? ''

    const shader = (await ui.find({ type: 'Shader' })) as { props?: { module?: string } } | undefined

    expect(shader?.props?.module).toBe('hooks/infinity-field.ts')
    expect(source).not.toContain('WORKS FOR ME')
    expect(source).toContain('id="infinities"')
    expect(source.length < 131072).toBe(true)
    await ui.unmount()
  }
})

const PANE = {
  plugin: 'agentics-foundation',
  component: 'Pane',
  requestId: 'works-for-me',
  props: {
    title: 'Works for me',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('the side panel shows WORKS FOR ME on every surface', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    const svg = (await ui.find({ type: 'Svg' })) as { props?: { source?: string } } | undefined
    const source = svg?.props?.source ?? ''

    expect(source).toContain('WORKS')
    expect(source).toContain('ME')
    await ui.unmount()
  }

  for (const surface of ['terminal', 'vscode'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })

    expect((await ui.find({ type: 'Text', text: /WORKS FOR ME/ }))?.text).toBe('WORKS FOR ME')
    await ui.unmount()
  }
})
