export type Win = { kind: string; percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    'plan-usage': { windows: Win[]; isOpen: boolean }
  }
}
