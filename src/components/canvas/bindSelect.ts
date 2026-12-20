import type { ThreeEvent } from "@react-three/fiber"

export function bindSelect(onSelect?: () => void) {
  if (!onSelect) return {}
  return {
    onClick: (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation()
      onSelect()
    },
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation()
      document.documentElement.dataset.cursor = "hover"
    },
    onPointerOut: () => {
      document.documentElement.dataset.cursor = ""
    },
  }
}
