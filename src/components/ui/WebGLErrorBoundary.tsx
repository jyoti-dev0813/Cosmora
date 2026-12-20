"use client"

import { Component, type ReactNode } from "react"
import { WebGLFallback } from "@/components/ui/WebGLFallback"

type Props = {
  children: ReactNode
  fallback?: ReactNode
}

type State = {
  failed: boolean
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? <WebGLFallback />
    return this.props.children
  }
}
