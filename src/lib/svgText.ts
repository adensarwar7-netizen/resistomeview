export function fitSvgText({ fontSize, width, height, maxWidth, maxHeight }: { fontSize: number; width: number; height: number; maxWidth: number; maxHeight: number }) {
  const scale = Math.min(1, maxWidth / width, maxHeight / height)
  return fontSize * scale
}
