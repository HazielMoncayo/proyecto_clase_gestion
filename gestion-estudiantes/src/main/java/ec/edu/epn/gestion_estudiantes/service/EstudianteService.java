package ec.edu.epn.gestion_estudiantes.service;

import ec.edu.epn.gestion_estudiantes.dto.EstudianteRequest;
import ec.edu.epn.gestion_estudiantes.model.Estudiante;
import ec.edu.epn.gestion_estudiantes.repository.EstudianteRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EstudianteService {

    private final EstudianteRepository repository;

    public EstudianteService(EstudianteRepository repository) {
        this.repository = repository;
    }

    public List<Estudiante> listar() {
        return repository.findAll();
    }

    public Estudiante registrar(EstudianteRequest request) {
        if (repository.existsByCedula(request.getCedula())) {
            throw new CedulaDuplicadaException(
                "Ya existe un estudiante registrado con ese número de documento"
            );
        }
        if (!validarCedulaEcuatoriana(request.getCedula())) {
            throw new CedulaInvalidaException("La cédula ingresada no es válida");
        }

        Estudiante e = new Estudiante(
            request.getCedula(),
            request.getNombre(),
            request.getApellido(),
            request.getPaisNacimiento(),
            request.getCiudadNacimiento(),
            request.getFechaNacimiento(),
            request.getDireccion(),
            request.getTelefono()
        );
        return repository.save(e);
    }

    private boolean validarCedulaEcuatoriana(String cedula) {
        if (cedula == null || cedula.length() != 10) return false;
        if (!cedula.matches("\\d{10}")) return false;

        int provincia = Integer.parseInt(cedula.substring(0, 2));
        if (provincia < 1 || provincia > 24) return false;

        int tercerDigito = Integer.parseInt(cedula.substring(2, 3));
        if (tercerDigito > 5) return false;

        int[] coeficientes = {2, 1, 2, 1, 2, 1, 2, 1, 2};
        int suma = 0;

        for (int i = 0; i < 9; i++) {
            int valor = Integer.parseInt(String.valueOf(cedula.charAt(i))) * coeficientes[i];
            suma += (valor >= 10) ? valor - 9 : valor;
        }

        int digitoVerificador = Integer.parseInt(cedula.substring(9));
        int residuo = suma % 10;
        int resultado = (residuo == 0) ? 0 : 10 - residuo;

        return resultado == digitoVerificador;
    }

    public static class CedulaDuplicadaException extends RuntimeException {
        public CedulaDuplicadaException(String message) { super(message); }
    }

    public static class CedulaInvalidaException extends RuntimeException {
        public CedulaInvalidaException(String message) { super(message); }
    }
}
