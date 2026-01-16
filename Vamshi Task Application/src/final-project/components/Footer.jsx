function Footer({ total, completed }) {
  const remaining = total - completed
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <footer className="footer">
      <div className="stat">
        <p className="stat-label">Total</p>
        <p className="stat-value">{total}</p>
      </div>
      <div className="stat">
        <p className="stat-label">Completed</p>
        <p className="stat-value">{completed}</p>
      </div>
      <div className="stat">
        <p className="stat-label">Focus score</p>
        <p className="stat-value accent">{completionRate}%</p>
        <p className="stat-hint">
          {remaining > 0
            ? `${remaining} left to finish`
            : 'You cleared the list!'}
        </p>
      </div>
    </footer>
  )
}

export default Footer
