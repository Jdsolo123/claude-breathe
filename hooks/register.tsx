import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { scene } from './scene'

const PANE = 'breathe'

const run = atom({ plugin: 'breathe', key: 'run' } as const, 0, { shape: 'run-1' })

// Each open or "Go again" bumps the run, so the drawing restarts from the top.
async function start($: EngineInterface) {
  await update($, run, n => n + 1)
  await $.ui.open({ id: PANE, title: 'Breathe', placement: 'full', closeOnEscape: true, focus: true, backgroundColor: '#d9b200' })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'breathe', description: 'Box breathing: 4 cycles of 4-4-4-4' })

    return next(e)
  })

  on('command.run', { command: 'breathe' }, async $ => {
    await start($)

    return { text: 'Breathe in. Hold. Breathe out. Hold.' }
  })

  // The always-there button, in the gutter beside the message box.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.maxColumns < 9) {
      return next(e)
    }

    const { Box, Client } = $.ui.resolve(e)

    // A zero-width cell, with the button floated out to the chat pane's left corner.
    const left = e.props.floatColumns > 60 ? -(e.props.floatColumns - 54) : 0

    return (
      <Box width={0}>
        <Box position="absolute" left={left} bottom={0}>
          <Client key="breathe-btn" module="./button.tsx" width={15} />
        </Box>
      </Box>
    )
  })

  on('ui.message', { element: 'breathe-btn' }, async ($, e, next) => {
    await start($)

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Svg, Button } = $.ui.resolve(e)
    const n = await read($, run)

    return (
      <Box flexDirection="column" alignItems="center">
        <Svg source={scene(n)} alt="Box breathing: the Clawd crab floats in a square whose edge fills, four seconds a side" width={640} height={693} isInteractive />
        <Box flexDirection="row">
          <Button key="again" onPress={() => update($, run, x => x + 1)}>
            Go again
          </Button>
          <Button key="close" role="dismiss" onPress={() => $.ui.close({ id: PANE })}>
            Close
          </Button>
        </Box>
      </Box>
    )
  })
}
