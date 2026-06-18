export interface Estudiante {
  id: number
  cedula: string
  nombre: string
  apellido: string
  paisNacimiento: string
  ciudadNacimiento: string
  fechaNacimiento: string
  direccion: string
  telefono: string
}

export interface EstudianteRequest {
  cedula: string
  nombre: string
  apellido: string
  paisNacimiento: string
  ciudadNacimiento: string
  fechaNacimiento: string
  direccion: string
  telefono: string
}

export interface ErrorResponse {
  error: string
}

export interface SuccessResponse {
  mensaje: string
  id: string
}
