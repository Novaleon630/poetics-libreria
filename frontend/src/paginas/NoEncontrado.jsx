import { Link } from 'react-router-dom'
import { Container, Button } from 'react-bootstrap'
import { FaHome, FaExclamationTriangle } from 'react-icons/fa'

function NoEncontrado() {
    return (
        <div style={{
            minHeight: '90vh',
            backgroundColor: '#f8f9fa',
            display: 'flex',
            alignItems: 'center'
        }}>
            <Container className="text-center">
                <FaExclamationTriangle
                    size={80}
                    color="#4361ee"
                    className="mb-4 animar-subir"
                />
                <h1 className="fw-bold mb-2" style={{ fontSize: '5rem', color: '#1a1a2e' }}>
                    404
                </h1>
                <h4 className="fw-bold text-muted mb-3">
                    Pagina no encontrada
                </h4>
                <p className="text-muted mb-5">
                    La pagina que buscas no existe o fue movida.
                </p>
                <Button
                    as={Link}
                    to="/"
                    size="lg"
                    className="btn-poetics px-5"
                    style={{
                        backgroundColor: '#4361ee',
                        border: 'none',
                        borderRadius: '10px'
                    }}
                >
                    <FaHome className="me-2" />
                    Volver al Inicio
                </Button>
            </Container>
        </div>
    )
}

export default NoEncontrado