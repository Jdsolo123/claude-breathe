// The pressable cell beside the prompt: a BesidePrompt cell takes no Button, so
// this Client hears the pointer and tells the hooks module.

export default function BreatheButton(_props: unknown, surface: any) {
  const { Box, Text } = surface.elements

  if (surface.state === undefined) {
    surface.setState({ isHover: false })
    surface.onPointer((e: { type: string }) => {
      if (e.type === 'down') surface.post({ press: true })
      if (e.type === 'enter') surface.setState({ isHover: true })
      if (e.type === 'leave') surface.setState({ isHover: false })
    })
  }

  const fill = surface.state?.isHover === true ? '#ffe94d' : '#fbdc0f'

  return (
    <Box borderStyle="round" borderColor={fill} backgroundColor={fill} paddingX={1}>
      <Text bold color="#3b2f00">
        🫧 Breathe
      </Text>
    </Box>
  )
}
