import { useState } from 'react'
import { Link } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { registrarEstudiante } from '../api/estudiantes'
import {
  validateRequired,
  validateCedula,
  validateTelefono,
  validateFechaNacimiento,
} from '../utils/validators'

interface FieldErrors {
  cedula?: string | null
  nombre?: string | null
  apellido?: string | null
  paisNacimiento?: string | null
  ciudadNacimiento?: string | null
  fechaNacimiento?: string | null
  direccion?: string | null
  telefono?: string | null
}

interface Mensaje {
  tipo: 'success' | 'error'
  texto: string
}

export default function EstudianteForm() {
  const [form, setForm] = useState({
    cedula: '',
    nombre: '',
    apellido: '',
    paisNacimiento: '',
    ciudadNacimiento: '',
    fechaNacimiento: null as Date | null,
    direccion: '',
    telefono: '',
  })

  const [errors, setErrors] = useState<FieldErrors>({})
  const [mensaje, setMensaje] = useState<Mensaje | null>(null)
  const [enviando, setEnviando] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  function handleDateChange(date: Date | null) {
    if (!date) {
      setForm((prev) => ({ ...prev, fechaNacimiento: null }))
      if (errors.fechaNacimiento) {
        setErrors((prev) => ({ ...prev, fechaNacimiento: null }))
      }
      return
    }

    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)

    if (date > hoy) {
      setForm((prev) => ({ ...prev, fechaNacimiento: null }))
      setErrors((prev) => ({
        ...prev,
        fechaNacimiento: 'La fecha de nacimiento no puede ser una fecha futura',
      }))
      return
    }

    const ochentaAtras = new Date()
    ochentaAtras.setFullYear(ochentaAtras.getFullYear() - 80)
    ochentaAtras.setHours(0, 0, 0, 0)

    if (date < ochentaAtras) {
      setForm((prev) => ({ ...prev, fechaNacimiento: null }))
      setErrors((prev) => ({
        ...prev,
        fechaNacimiento: 'La fecha de nacimiento no puede ser anterior a 80 años',
      }))
      return
    }

    setForm((prev) => ({ ...prev, fechaNacimiento: date }))
    if (errors.fechaNacimiento) {
      setErrors((prev) => ({ ...prev, fechaNacimiento: null }))
    }
  }

  function validate(): FieldErrors {
    return {
      cedula: validateCedula(form.cedula),
      nombre: validateRequired(form.nombre),
      apellido: validateRequired(form.apellido),
      paisNacimiento: validateRequired(form.paisNacimiento),
      ciudadNacimiento: validateRequired(form.ciudadNacimiento),
      fechaNacimiento: validateFechaNacimiento(form.fechaNacimiento),
      direccion: validateRequired(form.direccion),
      telefono: validateTelefono(form.telefono),
    }
  }

  function hasErrors(e: FieldErrors): boolean {
    return Object.values(e).some((v) => v !== null && v !== undefined)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMensaje(null)

    const fieldErrors = validate()
    setErrors(fieldErrors)

    if (hasErrors(fieldErrors)) return

    setEnviando(true)

    const body = {
      ...form,
      fechaNacimiento: form.fechaNacimiento
        ? form.fechaNacimiento.toISOString().split('T')[0]
        : '',
    }

    const result = await registrarEstudiante(body)
    setEnviando(false)

    if (result.ok) {
      setMensaje({ tipo: 'success', texto: result.data.mensaje })
      setForm({
        cedula: '',
        nombre: '',
        apellido: '',
        paisNacimiento: '',
        ciudadNacimiento: '',
        fechaNacimiento: null,
        direccion: '',
        telefono: '',
      })
      setErrors({})
    } else {
      setMensaje({ tipo: 'error', texto: result.error })
    }
  }

  return (
    <form className="epn-form" onSubmit={handleSubmit} noValidate>
      <h2 style={{ margin: 0, color: 'var(--epn-blue)' }}>Registrar Estudiante</h2>

      <Link to="/estudiantes" className="epn-link">Ver estudiantes registrados</Link>

      {mensaje && (
        <div className={mensaje.tipo === 'success' ? 'epn-success' : 'epn-error'}>
          {mensaje.texto}
        </div>
      )}

      <div className="epn-grid">
        <div className="epn-field">
          <label className="epn-label" htmlFor="cedula">Cédula</label>
          <input
            id="cedula"
            name="cedula"
            className={`epn-input${errors.cedula ? ' epn-input--error' : ''}`}
            value={form.cedula}
            onChange={handleChange}
            placeholder="1234567890"
          />
          {errors.cedula && <span className="epn-field-error">{errors.cedula}</span>}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            className={`epn-input${errors.nombre ? ' epn-input--error' : ''}`}
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre"
          />
          {errors.nombre && <span className="epn-field-error">{errors.nombre}</span>}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="apellido">Apellido</label>
          <input
            id="apellido"
            name="apellido"
            className={`epn-input${errors.apellido ? ' epn-input--error' : ''}`}
            value={form.apellido}
            onChange={handleChange}
            placeholder="Apellido"
          />
          {errors.apellido && <span className="epn-field-error">{errors.apellido}</span>}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="paisNacimiento">País de Nacimiento</label>
          <input
            id="paisNacimiento"
            name="paisNacimiento"
            className={`epn-input${errors.paisNacimiento ? ' epn-input--error' : ''}`}
            value={form.paisNacimiento}
            onChange={handleChange}
            placeholder="Ecuador"
          />
          {errors.paisNacimiento && (
            <span className="epn-field-error">{errors.paisNacimiento}</span>
          )}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="ciudadNacimiento">Ciudad de Nacimiento</label>
          <input
            id="ciudadNacimiento"
            name="ciudadNacimiento"
            className={`epn-input${errors.ciudadNacimiento ? ' epn-input--error' : ''}`}
            value={form.ciudadNacimiento}
            onChange={handleChange}
            placeholder="Quito"
          />
          {errors.ciudadNacimiento && (
            <span className="epn-field-error">{errors.ciudadNacimiento}</span>
          )}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
          <DatePicker
            id="fechaNacimiento"
            selected={form.fechaNacimiento}
            onChange={handleDateChange}
            dateFormat="dd/MM/yyyy"
            placeholderText="dd/mm/aaaa"
            className={`epn-input${errors.fechaNacimiento ? ' epn-input--error' : ''}`}
            wrapperClassName="epn-datepicker-wrapper"
            autoComplete="off"
          />
          {errors.fechaNacimiento && (
            <span className="epn-field-error">{errors.fechaNacimiento}</span>
          )}
        </div>

        <div className="epn-field epn-grid-full">
          <label className="epn-label" htmlFor="direccion">Dirección</label>
          <input
            id="direccion"
            name="direccion"
            className={`epn-input${errors.direccion ? ' epn-input--error' : ''}`}
            value={form.direccion}
            onChange={handleChange}
            placeholder="Dirección domiciliaria"
          />
          {errors.direccion && <span className="epn-field-error">{errors.direccion}</span>}
        </div>

        <div className="epn-field">
          <label className="epn-label" htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            className={`epn-input${errors.telefono ? ' epn-input--error' : ''}`}
            value={form.telefono}
            onChange={handleChange}
            placeholder="0999999999"
          />
          {errors.telefono && <span className="epn-field-error">{errors.telefono}</span>}
        </div>
      </div>

      <button type="submit" className="epn-btn" disabled={enviando}>
        {enviando ? 'Registrando...' : 'Registrar Estudiante'}
      </button>
    </form>
  )
}
