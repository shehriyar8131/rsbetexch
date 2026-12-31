import { useState } from 'react'
import {
  Container, Row, Col, Card,
  Form, InputGroup, Button
} from 'react-bootstrap'
import logo      from '../../assets/rsbetexch-logo.png'
import bgImage   from '../../assets/rsbetexch-bg.png'
import Particles from '../../components/Particles'
import '../../styles/login.css'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Browser handles required natively — agar yahan aaya toh valid hai
    setLoading(true)
    setTimeout(() => setLoading(false), 1800)
  }

  return (
    <div className="rbe-page">
      <div className="rbe-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="rbe-overlay" />
      <Particles />

      <Container fluid="sm">
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5} xxl={4}>

            <Card className="rbe-card border-0 text-center px-2 px-sm-3 px-md-4 py-4">
              <Card.Body className="p-3 p-sm-4">

                {/* Logo */}
                <div className="d-flex justify-content-center mb-3">
                  <div className="rbe-logo-ring">
                    <img
                      src={logo}
                      alt="RsBetExch – Pakistan's No.1 Sports Betting Exchange"
                      width="102"
                      height="102"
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

                {/* Form — NO noValidate, NO validated state — pure HTML5 required */}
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
                            Verifying…
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2" />
                            Login Now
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
