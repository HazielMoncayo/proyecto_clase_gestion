package ec.edu.epn.gestion_estudiantes.repository;

import ec.edu.epn.gestion_estudiantes.model.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    boolean existsByCedula(String cedula);
}
