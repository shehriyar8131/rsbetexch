import { useState } from 'react'
import { Container, Row, Col, Card, Form, InputGroup, Button } from 'react-bootstrap'
import toast from 'react-hot-toast'
import logo      from '../../assets/rsbetexch-logo.png'
import bgImage   from '../../assets/rsbetexch-bg.png'
import Particles from '../../components/Particles'
import '../../styles/login.css'

const WHATSAPP = 'https://wa.me/923417188431'

/* ── Premium toast content ─────────────────── */
function DevToast({ toastId }) {
  return (
    <div className="rbe-toast">
      {/* Animated gold bar */}
      <div className="rbe-toast-bar" />

      {/* Header */}
      <div className="rbe-toast-head">
        <div className="rbe-toast-icon">
          <i className="bi bi-tools" style={{ color: '#D4AF37' }} />
        </div>
        <span className="rbe-toast-title">Website Under Development</span>
      </div>

      {/* Body */}
      <p className="rbe-toast-body">
        Hamari site abhi develop ho rahi hai.<br />
        ID lene ke liye WhatsApp karo:
      </p>

      {/* WhatsApp CTA */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="rbe-toast-wa"
        onClick={() => toast.dismiss(toastId)}
      >
        <i className="bi bi-whatsapp" />
        <span>WhatsApp Karo</span>
        <span className="rbe-toast-wa-num">0341-7188431</span>
      </a>
    </div>
  )
}

/* ── Main component ────────────────────────── */
export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      toast(
        (t) => <DevToast toastId={t.id} />,
        {
          duration: 9000,
          style: {
            background: 'linear-gradient(145deg, #0d0120, #130228)',
            border: '1px solid rgba(212,175,55,0.40)',
            borderRadius: '16px',
            padding: '18px 20px',
            maxWidth: '360px',
            boxShadow:
              '0 0 0 1px rgba(212,175,55,0.08), 0 12px 40px rgba(0,0,0,0.70), 0 0 30px rgba(212,175,55,0.10)',
          },
          icon: null,
        }
      )
    }, 1200)
  }

  return (
    <div className="rbe-page">
      <div className="rbe-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="rbe-overlay" />
      <Particles />

      <Container fluid="sm">
        <Row className="justify-content-center">
          <Col xs={11} sm={9} md={7} lg={5} xl={4} xxl={4}>
            <Card className="rbe-card border-0 text-center">
              <Card.Body className="p-4 p-sm-5">

                {/* Logo */}
                <div className="d-flex justify-content-center mb-3">
                  <div className="rbe-logo-ring">
                    <img
                      src={logo}
                      alt="RsBetExch – Pakistan's No.1 Sports Betting Exchange"
                      width="108" height="108"
                    />
                  </div>
                </div>

                {/* Brand */}
                <h1 className="rbe-brand mb-1">
                  <span className="rs">Rs</span>
                  <span className="bet">Bet</span>
                  <span className="exch">Exch</span>
                </h1>
                <p className="rbe-tagline mb-3">Pakistan's No.1 Betting Exchange</p>

                <div className="rbe-divider mb-4" />

                {/* ── FORM ── */}
                <Form onSubmit={handleSubmit} autoComplete="off">

                  {/* Username */}
                  <Form.Group className="mb-3">
                    <label className="rbe-label">
                      <i className="bi bi-person-fill me-1" />Username
                    </label>
                    <InputGroup className="rbe-input-group">
                      <InputGroup.Text>
                        <i className="bi bi-at" />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        aria-label="Username"
                        required
                        minLength={3}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Password */}
                  <Form.Group className="mb-4">
                    <label className="rbe-label">
                      <i className="bi bi-lock-fill me-1" />Password
                    </label>
                    <InputGroup className="rbe-input-group">
                      <InputGroup.Text>
                        <i className="bi bi-key-fill" />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        autoComplete="new-password"
                        aria-label="Password"
                        required
                        minLength={6}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Submit */}
                  <div className="d-grid">
                    <Button
                      type="submit"
                      className="rbe-login-btn"
                      disabled={loading}
                      size="lg"
                    >
                      {loading ? (
                        <>
                          <i className="bi bi-arrow-repeat rbe-spin me-2" />
                          Logging in…
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2" />
                          Login
                        </>
                      )}
                    </Button>
                  </div>

                </Form>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
