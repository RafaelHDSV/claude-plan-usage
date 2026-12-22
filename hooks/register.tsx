import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Win } from '../types'

// Only show the band when some window passes this percentage (0 = always).
const MIN_SHOW = 0
// Avisos (toast) ao cruzar estes percentuais, uma vez por janela.
const ALERTS = [80, 90]

const windows = atom({ plugin: 'plan-usage', key: 'windows' } as const, [] as Win[])
const isOpen = atom({ plugin: 'plan-usage', key: 'isOpen' } as const, false)

// Separador visível entre sessão e semana: espaços sozinhos são colapsados pelo botão.
const SEPARADOR = '│'

const label = (k: string) => (k === 'five_hour' ? 'Session (5h)' : k === 'seven_day' ? 'Week' : k)
// Cores do próprio tema (claro/escuro), não hex fixo: mantêm o contraste nos dois.
const tone = (p: number) => (p >= 80 ? 'error' : p >= 50 ? 'warning' : 'success')

function left(iso?: string): string {
  if (!iso) return ''
  const s = Math.floor((Date.parse(iso) - Date.now()) / 1000)
  if (!(s > 0)) return 'now'
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60)
  return d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h${String(m).padStart(2, '0')}m` : `${Math.max(m, 1)}m`
}

// "hoje às 18:30", "amanhã às 09:00" ou "qua, 24/12 às 09:00" (horário local).
function at(iso?: string): string {
  if (!iso) return ''
  try {
    const t = new Date(iso)
    const hm = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    const day = (x: Date) => x.toDateString()
    const now = new Date()
    if (day(t) === day(now)) return `today at ${hm}`
    if (day(t) === day(new Date(now.getTime() + 86400000))) return `tomorrow at ${hm}`
    return `${t.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at ${hm}`
  } catch {
    return ''
  }
}

const tokens = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n))

export const register: Register = on => {
  const alerted = new Map<string, number>()

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) {
      await update($, windows, () => e.rateLimits.map(r => ({ kind: r.kind, percentUsed: r.percentUsed, resetsAt: r.resetsAt })))
      for (const r of e.rateLimits) {
        const key = `${r.kind}|${r.resetsAt ?? ''}`
        const done = alerted.get(key) ?? 0
        const hit = ALERTS.filter(a => r.percentUsed >= a && a > done).pop()
        if (hit !== undefined) {
          alerted.set(key, hit)
          $.ui.toast(`${label(r.kind)}: ${Math.round(r.percentUsed)}% of the limit used`)
        }
      }
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    let list = await read($, windows)
    let usage: Awaited<ReturnType<typeof $.session.usage>> | null = null
    const open = await read($, isOpen)
    try {
      if (list.length === 0 || open) usage = await $.session.usage()
      if (list.length === 0 && usage) {
        list = usage.rateLimits.map(r => ({ kind: r.kind, percentUsed: r.percentUsed, resetsAt: r.resetsAt }))
        if (list.length > 0) await update($, windows, () => list)
      }
    } catch {}
    if (list.length === 0) {
      // Estado vazio visível: mostra que o mod carregou e está esperando o primeiro dado.
      const { Text } = $.ui.resolve(e)
      return <Text dimColor>Plan usage: waiting for the first response…</Text>
    }
    if (list.every(w => w.percentUsed < MIN_SHOW)) return next(e)

    const { Box, Button, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'
    const toggle = () => update($, isOpen, v => !v)
    const NB = '\u00a0'

    // Cabeçalho: um Button só de Text (no VS Code, Box dentro do Button vira só o rótulo). É a única
    // parte clicável: a superfície não deixa o card inteiro ser um botão sem perder o layout.
    const header = (
      <Button key="toggle" plain onPress={toggle}>
        {list.map((w, i) => [
          i > 0 ? <Text key={`s${i}`} dimColor>{`${NB}${NB}${SEPARADOR}${NB}${NB}`}</Text> : null,
          <Text key={`t${i}`}>{`${label(w.kind)}${NB}${Math.round(w.percentUsed)}%${w.resetsAt ? `${NB}·${NB}${left(w.resetsAt)}` : ''}`}</Text>,
        ])}
        <Text dimColor>{`${NB}${NB}${open ? '▾' : '▸'}`}</Text>
      </Button>
    )
    if (!open) return header

    // Barra fina inline: preenchimento colorido sobre trilho neutro, numa coluna própria.
    const BAR = 22
    const track = isTerminal ? 'userMessageBackground' : 'promptBorder'
    const thin = isTerminal ? 1 : 0.3
    const meter = (w: Win) => (
      <Box width={BAR} height={thin} backgroundColor={track}>
        <Box width={`${Math.max(2, Math.round(Math.min(100, w.percentUsed)))}%`} height={thin} backgroundColor={tone(w.percentUsed)} />
      </Box>
    )

    // Todas as linhas na mesma grade: nome | valor | barra | complemento.
    const row = (key: string, name: string, value: string, extra?: string, color?: string, w?: Win) => (
      <Box key={key} gap="md" marginTop={0.3} alignItems="center">
        <Box minWidth={20}>
          <Text dimColor>{name}</Text>
        </Box>
        <Box minWidth={8}>
          <Text color={color} bold={color !== undefined} tabular>
            {value}
          </Text>
        </Box>
        <Box minWidth={BAR}>{w ? meter(w) : null}</Box>
        {extra ? <Text dimColor>{extra}</Text> : null}
      </Box>
    )

    const rows: JSX.Element[] = []
    for (const w of list) {
      rows.push(row(w.kind, label(w.kind), `${Math.round(w.percentUsed)}%`, w.resetsAt ? `resets ${at(w.resetsAt)} · in ${left(w.resetsAt)}` : undefined, tone(w.percentUsed), w))
    }
    const c = usage?.context
    if (c) {
      const cw: Win | undefined = c.percent !== undefined ? { kind: 'ctx', percentUsed: c.percent } : undefined
      rows.push(row('ctx', 'Context', cw ? `${Math.round(cw.percentUsed)}%` : '', c.tokens !== undefined ? `${tokens(c.tokens)} of ${tokens(c.window)}` : `${tokens(c.window)} window`, cw ? tone(cw.percentUsed) : undefined, cw))
    }
    if (usage?.cost) rows.push(row('cost', 'Session cost', `US$ ${usage.cost.usd.toFixed(2)}`, usage.cost.hasUnknownPrice ? 'estimate, unknown price' : 'estimate'))
    const pc = usage?.promptCache
    if (pc) rows.push(row('cache', 'Prompt cache', pc.isWarm ? 'warm' : 'cold', pc.isWarm && pc.expiresAt ? `expires in ${left(new Date(pc.expiresAt).toISOString())} · ${pc.ttl}` : pc.ttl))

    return (
      <Box flexDirection="column">
        {header}
        {rows}
      </Box>
    )
  })
}
