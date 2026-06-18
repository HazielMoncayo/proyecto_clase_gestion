package ec.edu.epn.gestion_estudiantes.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.time.LocalDate;

public class FechaNacimientoValidator implements ConstraintValidator<ValidFechaNacimiento, LocalDate> {

    @Override
    public boolean isValid(LocalDate value, ConstraintValidatorContext context) {
        if (value == null) return true;

        LocalDate hoy = LocalDate.now();

        if (value.isAfter(hoy)) {
            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate(
                "La fecha de nacimiento no puede ser una fecha futura"
            ).addConstraintViolation();
            return false;
        }

        LocalDate ochentaAtras = hoy.minusYears(80);
        if (value.isBefore(ochentaAtras)) {
            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate(
                "La fecha de nacimiento no puede ser anterior a 80 años"
            ).addConstraintViolation();
            return false;
        }

        return true;
    }
}
