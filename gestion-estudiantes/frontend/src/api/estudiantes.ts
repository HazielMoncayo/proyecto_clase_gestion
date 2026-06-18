import type { Estudiante, EstudianteRequest, SuccessResponse } from '../types'

const API_BASE = 'http://localhost:8080/api'

export async function obtenerEstudiantes(): Promise<Estudiante[]> {
  const res = await fetch(`${API_BASE}/estudiantes`)
  if (!res.ok) throw new Error('Error al obtener estudiantes')
  return res.json()
}

export async function registrarEstudiante(
  data: EstudianteRequest
): Promise<{ ok: true; data: SuccessResponse } | { ok: false; error: string; status: number }> {
  try {
    const res = await fetch(`${API_BASE}/estudiantes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    const body = await res.json()

    if (res.ok) {
      return { ok: true, data: body as SuccessResponse }
    }

    const msg =
      res.status === 409
        ? body.error
        : body.error ?? 'No se pudo conectar con el servidor. Intente nuevamente.'

    return { ok: false, error: msg, status: res.status }
  } catch {
    return {
      ok: false,
      error: 'No se pudo conectar con el servidor. Intente nuevamente.',
      status: 0,
    }
  }
}
