/**
 * Client half: show the current session's project directory in the
 * conversation title bar.
 *
 * The value comes from the session summary's own `cwd` — the same field the
 * Host uses for workspace grouping and hover cards — through the slot's
 * standard `useSessions` hook, so the plugin subscribes to one primitive value
 * and never folds session events itself.
 *
 * Display rules:
 * - plain, non-interactive text with no click target and no locale string;
 * - host theme token `--dsw-alias-label-tertiary` for the grey;
 * - registered after the interactive title-adjacent actions (order 30), so the
 *   title cluster's right-edge clipping takes this passive text before it can
 *   cover the background-job or subagent buttons;
 * - width capped as a fraction of the title row (`cqi`) and in two container
 *   breakpoints, then ellipsized at the START so the tail (the project name)
 *   stays readable; the full path is in the native tooltip;
 * - rendered whenever the Session reports a directory. The empty New Session
 *   home renders no title bar at all, so the path is absent there.
 */

import { Fragment, createElement, type ReactElement } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-session/client'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'

/** Props composed for one Session-header actions occupant. */
export type TitleCwdProps = PropsRuntime<'conversation.session.header.actions'>

/**
 * Component-local stylesheet: rendered as a sibling element, so React removes
 * it with the component and no global injection is needed. The title row is
 * the nearest inline-size container, so `cqi` tracks the real header width;
 * the pixel term stops a path from dominating a wide window, and the container
 * breakpoints shrink the cap on narrow headers.
 *
 * Start-side ellipsis: an RTL line box clips at its inline end (the left), so
 * the tail of the path stays visible and the ellipsis replaces the leading
 * directories. `text-align: left` keeps a short path left-aligned with the
 * title instead of right-aligned by the RTL base direction.
 */
const STYLE = `
.dsh-title-cwd {
  direction: rtl;
  unicode-bidi: isolate;
  text-align: left;
  max-width: min(30cqi, 320px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}
@container (max-width: 720px) {
  .dsh-title-cwd { max-width: min(24cqi, 200px); }
}
@container (max-width: 540px) {
  .dsh-title-cwd { max-width: 140px; }
}
`

/**
 * Render the Session's working directory in the header actions band.
 * @param props - composed Session header slot props.
 * @returns the grey path span, or null while the Session reports none.
 */
export function TitleCwd({ sessionId, useSessions }: TitleCwdProps): ReactElement | null {
  const cwd = useSessions(state => state.byId[sessionId]?.cwd)
  if (typeof cwd !== 'string' || cwd === '') return null
  return createElement(
    Fragment,
    null,
    createElement('style', { key: 'style' }, STYLE),
    createElement(
      'span',
      {
        key: 'path',
        className: 'dsh-title-cwd',
        title: cwd,
        'data-dsh-title-cwd': '',
      },
      // The path is one isolated LTR run: without it, the leading `/` is a
      // neutral character in the RTL line box and bidi moves it to the end.
      createElement('bdi', { dir: 'ltr' }, cwd),
    ),
  )
}

/** Client plugin inject list: the slot registry. */
export const inject = ['slots']

/**
 * Register the header occupant, re-registering while its owner declaration is
 * present.
 * @param ctx - client plugin context.
 */
export function apply(ctx: Context): void {
  ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
    name: 'conversation.session.header.actions',
    id: 'dsh-title-cwd',
    // Passive chrome sits after the interactive entries (subagent 10,
    // background jobs 20), so right-edge clipping sacrifices it first.
    order: 30,
  }, TitleCwd))
}
