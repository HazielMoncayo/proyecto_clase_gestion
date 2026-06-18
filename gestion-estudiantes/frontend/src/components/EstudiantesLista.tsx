import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Estudiante } from '../types'
import { obtenerEstudiantes } from '../api/estudiantes'

export default function EstudiantesLista() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    obtenerEstudiantes()
      .then((data) => setEstudiantes(data))
      .catch(() => setError('No se pudieron cargar los estudiantes'))
      .finally(() => setCargando(false))
  }, [])

  function formatearFecha(iso: string): string {
    const [y, m, d] = iso.split('-')
    return `${d}/${m}/${y}`
  }

  return (
    <div className="epn-card">
      <div className="epn-card-header">
        <h2>Estudiantes Registrados</h2>
        <Link to="/" className="epn-btn epn-btn--small">
          Registrar Estudiante
        </Link>
      </div>

      {cargando && <p className="epn-muted">Cargando estudiantes...</p>}

      {error && <div className="epn-error">{error}</div>}

      {!cargando && !error && estudiantes.length === 0 && (
        <p className="epn-empty">No hay estudiantes registrados</p>
      )}

      {!cargando && !error && estudiantes.length > 0 && (
        <div className="epn-table-wrapper">
          <table className="epn-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cédula</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>País</th>
                <th>Ciudad</th>
                <th>Fecha de Nacimiento</th>
                <th>Dirección</th>
                <th>Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {estudiantes.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.cedula}</td>
                  <td>{e.nombre}</td>
                  <td>{e.apellido}</td>
                  <td>{e.paisNacimiento}</td>
                  <td>{e.ciudadNacimiento}</td>
                  <td>{formatearFecha(e.fechaNacimiento)}</td>
                  <td>{e.direccion}</td>
                  <td>{e.telefono}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
