/**
 * A link to a rival's own page, on a comparison page. Always nofollow (no ranking signal passes), always dated: the
 * reader sees the day we read the page next to every claim taken from it.
 */
export function RivalLink({ href, read, children }: { href: string; read: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-accent hover:underline underline-offset-4" target="_blank" rel="nofollow noopener noreferrer">
      {children}, read {read}
    </a>
  )
}
