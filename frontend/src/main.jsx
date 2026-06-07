import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import { AuthProveedor } from './contexto/AuthContexto.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProveedor>
            <App />
        </AuthProveedor>
    </StrictMode>
)