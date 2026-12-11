export default function Sidebar() {
  return (
    <aside>
        <div className="Icon_Section"></div>
        <nav className="Navigation_Section">
            <span className="Navigation_Span">Main</span>
            <a className="Navigation_Link" href="#">Overview</a>
            <a className="Navigation_Link" href="#">Calendar</a>
            <a className="Navigation_Link" href="#">Trening</a>
        </nav>
        <section className="Tools_Section">
            <a className="Navigation_Link" href="#">Analytics</a>
        </section>
        <section className="LogOut_Section"></section>
    </aside>
  )
}