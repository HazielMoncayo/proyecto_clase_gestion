package ec.edu.epn.gestion_estudiantes.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = FechaNacimientoValidator.class)
@Target({ElementType.FIELD, ElementType.METHOD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidFechaNacimiento {
    String message() default "Fecha de nacimiento invalida";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
