export default function Pagination({ currentPage = 1, limitPage = 1, onChangePage = () => {} }) {
  const totalPages = Math.max(1, Number(limitPage) || 1)
  const page = Math.min(Math.max(1, Number(currentPage) || 1), totalPages)

  const goto = (p) => {
    const next = Math.min(Math.max(1, p), totalPages)
    if (next !== page) onChangePage(next)
  }

  const makeBtn = (label, p, opts = {}) => (
    <button
      key={`${label}-${p}`}
      onClick={() => goto(p)}
      disabled={opts.disabled}
      aria-current={opts.active ? 'page' : undefined}
      style={{
        minWidth: 36,
        height: 36,
        padding: '0 10px',
        borderRadius: 8,
        border: '1px solid #ddd',
        background: opts.active ? '#2563eb' : '#fff',
        color: opts.active ? '#fff' : '#111',
        cursor: opts.disabled ? 'not-allowed' : 'pointer',
        opacity: opts.disabled ? 0.6 : 1,
      }}
    >
      {label}
    </button>
  )

  const renderPages = () => {
    const items = []
    const windowSize = 1 
    const start = Math.max(1, page - windowSize)
    const end = Math.min(totalPages, page + windowSize)

    const pushEllipsis = (key) => (
      <span key={`dots-${key}`} style={{ padding: '0 8px', color: '#888' }}>…</span>
    )

    if (start > 1) {
      items.push(makeBtn(1, 1, { active: page === 1 }))
      if (start > 2) items.push(pushEllipsis('start'))
    }

    for (let p = start; p <= end; p++) {
      items.push(makeBtn(p, p, { active: p === page }))
    }

    if (end < totalPages) {
      if (end < totalPages - 1) items.push(pushEllipsis('end'))
      items.push(makeBtn(totalPages, totalPages, { active: page === totalPages }))
    }

    return items
  }

  return (
    <div
      role="navigation"
      aria-label="Pagination"
      style={{
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        flexWrap: 'wrap',
      }}
    >
      {makeBtn('Prev', page - 1, { disabled: page <= 1 })}
      {renderPages()}
      {makeBtn('Next', page + 1, { disabled: page >= totalPages })}
    </div>
  )
}
