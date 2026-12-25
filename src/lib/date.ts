/** "Dec 25, 2026" in the phone's own language/format. */
export const formatDate = (ms: number) =>
  new Date(ms).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
