const ERROR_OBLIGATORIO = 'Este campo es obligatorio'

export function validateRequired(value: string): string | null {
  return value.trim() ? null : ERROR_OBLIGATORIO
}

export function validateCedula(value: string): string | null {
  if (!value) return ERROR_OBLIGATORIO
  if (!/^\d{10}$/.test(value)) return 'La cédula debe tener 10 dígitos'
  if (!validarModulo10(value)) return 'La cédula ingresada no es válida'
  return null
}

export function validateTelefono(value: string): string | null {
  if (!value) return ERROR_OBLIGATORIO
  if (!/^\d{7,}$/.test(value)) return 'Ingrese un número de teléfono válido'
  return null
}

export function validateFechaNacimiento(value: Date | null): string | null {
  if (!value) return ERROR_OBLIGATORIO
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  if (value > hoy) return 'La fecha de nacimiento no puede ser una fecha futura'
  const ochentaAtras = new Date()
  ochentaAtras.setFullYear(ochentaAtras.getFullYear() - 80)
  ochentaAtras.setHours(0, 0, 0, 0)
  if (value < ochentaAtras) return 'La fecha de nacimiento no puede ser anterior a 80 años'
  return null
}

function validarModulo10(cedula: string): boolean {
  if (cedula.length !== 10) return false

  const provincia = parseInt(cedula.substring(0, 2), 10)
  if (provincia < 1 || provincia > 24) return false

  const tercerDigito = parseInt(cedula.substring(2, 3), 10)
  if (tercerDigito > 5) return false

  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2]
  let suma = 0

  for (let i = 0; i < 9; i++) {
    let valor = parseInt(cedula.charAt(i), 10) * coeficientes[i]
    suma += valor >= 10 ? valor - 9 : valor
  }

  const digitoVerificador = parseInt(cedula.substring(9), 10)
  const residuo = suma % 10
  const resultado = residuo === 0 ? 0 : 10 - residuo

  return resultado === digitoVerificador
}
