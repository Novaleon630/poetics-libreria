import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BarraNavegacion   from './componentes/Navbar.jsx'
import RutaProtegida     from './componentes/RutaProtegida.jsx'
import Inicio            from './paginas/Inicio.jsx'
import Login             from './paginas/Login.jsx'
import Registro          from './paginas/Registro.jsx'
import Productos         from './paginas/Productos.jsx'
import Carrito           from './paginas/Carrito.jsx'
import Admin             from './paginas/Admin.jsx'
import NoEncontrado     from './paginas/NoEncontrado.jsx'

function App() {
    return (
        <BrowserRouter>
            <BarraNavegacion />
            <Routes>
                {/* Rutas públicas */}
                <Route path="/"          element={<Inicio />}    />
                <Route path="/login"     element={<Login />}     />
                <Route path="/registro"  element={<Registro />}  />
                <Route path="/productos" element={<Productos />} />

                {/* Ruta protegida — requiere login */}
                <Route path="/carrito" element={
                    <RutaProtegida>
                        <Carrito />
                    </RutaProtegida>
                } />

                {/* Ruta protegida — solo admin */}
                <Route path="/admin" element={
                    <RutaProtegida soloAdmin={true}>
                        <Admin />
                    </RutaProtegida>
                } />
                <Route path="*" element={<NoEncontrado />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App