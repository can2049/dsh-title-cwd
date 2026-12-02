// dsh-title-cwd Host half: no-op.
//
// The plugin is pure Client work. It reads the session's own working directory
// from the Client session list and renders it into the conversation Session
// header's actions band (title-adjacent chrome), so the Host side registers
// nothing and requests nothing.

export const name = 'dsh-title-cwd'

export const inject = []

export function apply(_ctx) {}
