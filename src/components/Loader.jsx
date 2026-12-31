import logo from '../assets/rsbetexch-logo.png'
import '../styles/loader.css'

export default function Loader() {
  return (
    <div className="rbe-loader-wrap" role="status" aria-label="Loading RsBetExch">

      {/* Center stack — logo + all rings perfectly centered */}
      <div className="rbe-ldr-stack">

        {/* Pulsing outer rings */}
        <div className="rbe-ldr-ring rbe-ldr-ring-3" />
        <div className="rbe-ldr-ring rbe-ldr-ring-2" />
        <div className="rbe-ldr-ring rbe-ldr-ring-1" />

        {/* Gold arc spinner */}
        <div className="rbe-ldr-arc" />

        {/* Purple counter arc */}
        <div className="rbe-ldr-arc-2" />

        {/* Logo — z-index 4, sits on top of everything */}
        <div className="rbe-ldr-logo">
          <img src={logo} alt="RsBetExch" width="98" height="98" />
        </div>

      </div>

      {/* Brand name */}
      <p className="rbe-ldr-brand">
        <span className="rs">Rs</span>
        <span className="bet">Bet</span>
        <span className="exch">Exch</span>
      </p>

      {/* Progress bar */}
      <div className="rbe-ldr-bar-track">
        <div className="rbe-ldr-bar-fill" />
      </div>

      {/* Sub label */}
      <p className="rbe-ldr-sub">Loading…</p>

    </div>
  )
}
