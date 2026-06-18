import { Routes, Route } from 'react-router-dom'
import './App.css'
import EstudianteForm from './components/EstudianteForm'
import EstudiantesLista from './components/EstudiantesLista'

function App() {
  return (
    <>
      <header className="epn-header">
        <h1>
          Sistema de Gestión de Estudiantes — <span>EPN</span>
        </h1>
      </header>
      <main className="epn-main">
        <Routes>
          <Route path="/" element={<EstudianteForm />} />
          <Route path="/estudiantes" element={<EstudiantesLista />} />
        </Routes>
      </main>
    </>
  )
}

export default App
