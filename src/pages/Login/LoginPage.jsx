import { useState } from 'react'
import {
  Container, Row, Col, Card,
  Form, InputGroup, Button
} from 'react-bootstrap'
import toast from 'react-hot-toast'
import logo      from '../../assets/rsbetexch-logo.png'
import bgImage   from '../../assets/rsbetexch-bg.png'
import Particles from '../../components/Particles'
import '../../styles/login.css'

const WHATSAPP = 'https://wa.me/923417188431'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate login attempt — show "under development" toast
    setTimeout(() => {
      setLoading(false)
      toast(
        (t) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>🚧</span>
              <span style={{ fontWeight: 700, color: '#D4AF37' }}>
                Website is Under Development
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
              Abhi site develop ho rahi hai. Contact karo:
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => toast.dismiss(t.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg,#128C7E,#25D366)',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '13px',
                marginTop: '2px',
              }}
            >
              <i className="bi bi-whatsapp" />
              WhatsApp: 0341-7188431
            </a>
          </div>
        ),
        {
          duration: 8000,
          style: {
            background: '#0d0120',
            border: '1px solid rgba(212,175,55,0.5)',
            borderRadius: '14px',
            padding: '16px 20px',
            maxWidth: '340px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 24px rgba(212,175,55,0.15)',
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
                      width="108"
                      height="108"
                    />
                  </div>
                </div>

                {/* Brand */}
                <h1 className="rbe-brand mb-2">
                  <span className="rs">Rs</span>
                  <span className="bet">Bet</span>
                  <span className="exch">Exch</span>
                </h1>

                <p className="rbe-tagline mb-3">Pakistan's No.1 Betting Exchange</p>

                <div className="rbe-divider mb-4" />

                <div className="rbe-form-wrap">
                  <Form onSubmit={handleSubmit} autoComplete="off">

                    {/* Username */}
                    <Form.Group className="mb-3">
                      <InputGroup className="rbe-input-group">
                        <InputGroup.Text>
                          <i className="bi bi-person-fill" />
                        </InputGroup.Text>
                        <Form.Control
                          type="text"
                          placeholder="Username"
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
                      <InputGroup className="rbe-input-group">
                        <InputGroup.Text>
                          <i className="bi bi-lock-fill" />
                        </InputGroup.Text>
                        <Form.Control
                          type="password"
                          placeholder="Password"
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
                </div>

              </Card.Body>
            </Card>

          </Col>
        </Row>
      </Container>
    </div>
  )
}
