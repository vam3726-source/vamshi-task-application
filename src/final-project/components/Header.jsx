function Header({ title, subtitle }) {
  return (
    <header className="header">
      <div className="title-block">
        <p className="eyebrow">Task Tracker</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
    </header>
  )
}

export default Header
