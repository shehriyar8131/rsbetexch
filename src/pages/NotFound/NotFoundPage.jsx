import { useNavigate } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import logo    from '../../assets/rsbetexch-logo.png'
import bgImage from '../../assets/rsbetexch-bg.png'
import Particles from '../../components/Particles'
import '../../styles/notfound.css'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="nf-page">
      <div className="nf-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="nf-overlay" />
      <Particles />

      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} className="text-center">

            {/* Logo */}
            <div className="nf-logo-wrap">
              <div className="nf-logo-ring">
                <img src={logo} alt="RsBetExch" width="80" height="80" />
              </div>
            </div>

            {/* 404 */}
            <div className="nf-code">404</div>

            {/* Divider */}
            <div className="nf-divider" />

            {/* Message */}
            <h1 className="nf-title">Page Not Found</h1>
            <p className="nf-desc">
              Yeh page exist nahi karta ya move ho gaya hai.
            </p>

            {/* Back button */}
            <button className="nf-btn" onClick={() => navigate('/user/login')}>
              <i className="bi bi-house-fill me-2" />
              Go to Login
            </button>

          </Col>
        </Row>
      </Container>
    </div>
  )
}
