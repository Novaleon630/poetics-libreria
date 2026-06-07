import cors from 'cors'

const configuracionCors = cors({
    origin:         'http://localhost:5173',
    methods:        ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'] 
})

export default configuracionCors