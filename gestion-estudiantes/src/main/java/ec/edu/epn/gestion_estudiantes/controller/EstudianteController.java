package ec.edu.epn.gestion_estudiantes.controller;

import ec.edu.epn.gestion_estudiantes.dto.EstudianteRequest;
import ec.edu.epn.gestion_estudiantes.model.Estudiante;
import ec.edu.epn.gestion_estudiantes.service.EstudianteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {

    private final EstudianteService service;

    public EstudianteController(EstudianteService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Estudiante>> listar() {
        return ResponseEntity.ok(service.listar());
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> registrar(@Valid @RequestBody EstudianteRequest request) {
        Estudiante e = service.registrar(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("mensaje", "Estudiante registrado correctamente",
                             "id", e.getId().toString()));
    }

    @ExceptionHandler(EstudianteService.CedulaDuplicadaException.class)
    public ResponseEntity<Map<String, String>> handleCedulaDuplicada(EstudianteService.CedulaDuplicadaException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(EstudianteService.CedulaInvalidaException.class)
    public ResponseEntity<Map<String, String>> handleCedulaInvalida(EstudianteService.CedulaInvalidaException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationErrors(MethodArgumentNotValidException ex) {
        String mensaje = ex.getBindingResult().getFieldErrors().stream()
                .map(e -> e.getDefaultMessage())
                .findFirst()
                .orElse("Error de validación");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", mensaje));
    }
}
