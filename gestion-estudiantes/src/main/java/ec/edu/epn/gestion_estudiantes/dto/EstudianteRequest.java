package ec.edu.epn.gestion_estudiantes.dto;

import ec.edu.epn.gestion_estudiantes.validation.ValidFechaNacimiento;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class EstudianteRequest {

    @NotBlank(message = "Este campo es obligatorio")
    @Pattern(regexp = "\\d{10}", message = "La cédula debe tener 10 dígitos")
    private String cedula;

    @NotBlank(message = "Este campo es obligatorio")
    private String nombre;

    @NotBlank(message = "Este campo es obligatorio")
    private String apellido;

    @NotBlank(message = "Este campo es obligatorio")
    private String paisNacimiento;

    @NotBlank(message = "Este campo es obligatorio")
    private String ciudadNacimiento;

    @NotNull(message = "Este campo es obligatorio")
    @ValidFechaNacimiento
    private LocalDate fechaNacimiento;

    @NotBlank(message = "Este campo es obligatorio")
    private String direccion;

    @NotBlank(message = "Este campo es obligatorio")
    @Pattern(regexp = "\\d{7,}", message = "Ingrese un número de teléfono válido")
    private String telefono;

    public @NotBlank(message = "Este campo es obligatorio") @Pattern(regexp = "\\d{10}", message = "La cédula debe tener 10 dígitos") String getCedula() { return cedula; }
    public void setCedula(@NotBlank(message = "Este campo es obligatorio") @Pattern(regexp = "\\d{10}", message = "La cédula debe tener 10 dígitos") String cedula) { this.cedula = cedula; }

    public @NotBlank(message = "Este campo es obligatorio") String getNombre() { return nombre; }
    public void setNombre(@NotBlank(message = "Este campo es obligatorio") String nombre) { this.nombre = nombre; }

    public @NotBlank(message = "Este campo es obligatorio") String getApellido() { return apellido; }
    public void setApellido(@NotBlank(message = "Este campo es obligatorio") String apellido) { this.apellido = apellido; }

    public @NotBlank(message = "Este campo es obligatorio") String getPaisNacimiento() { return paisNacimiento; }
    public void setPaisNacimiento(@NotBlank(message = "Este campo es obligatorio") String paisNacimiento) { this.paisNacimiento = paisNacimiento; }

    public @NotBlank(message = "Este campo es obligatorio") String getCiudadNacimiento() { return ciudadNacimiento; }
    public void setCiudadNacimiento(@NotBlank(message = "Este campo es obligatorio") String ciudadNacimiento) { this.ciudadNacimiento = ciudadNacimiento; }

    public @NotNull(message = "Este campo es obligatorio") @ValidFechaNacimiento LocalDate getFechaNacimiento() { return fechaNacimiento; }
    public void setFechaNacimiento(@NotNull(message = "Este campo es obligatorio") @ValidFechaNacimiento LocalDate fechaNacimiento) { this.fechaNacimiento = fechaNacimiento; }

    public @NotBlank(message = "Este campo es obligatorio") String getDireccion() { return direccion; }
    public void setDireccion(@NotBlank(message = "Este campo es obligatorio") String direccion) { this.direccion = direccion; }

    public @NotBlank(message = "Este campo es obligatorio") @Pattern(regexp = "\\d{7,}", message = "Ingrese un número de teléfono válido") String getTelefono() { return telefono; }
    public void setTelefono(@NotBlank(message = "Este campo es obligatorio") @Pattern(regexp = "\\d{7,}", message = "Ingrese un número de teléfono válido") String telefono) { this.telefono = telefono; }
}
