/**
 * Host half of the bundle.
 *
 * The capability lives entirely in the Client module (`src/client.ts`): it
 * reads the Session's working directory from the Client session list and
 * renders it in the conversation Session header. The Host row therefore only
 * has to exist; it registers nothing and requests nothing.
 */

export const name = 'dsh-title-cwd'

export const inject: string[] = []

export function apply(_ctx: unknown): void {}
