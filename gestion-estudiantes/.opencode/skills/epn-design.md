# EPN Design System — Escuela Politécnica Nacional

## Colores institucionales

| Color | Uso | Código |
|-------|-----|--------|
| Azul oscuro | Ciencia | `#1A2F6E` |
| Rojo | Triunfo | `#C41E3A` |
| Dorado | Nobleza | `#c9a84c` |

## Variables CSS

```css
:root {
  --epn-blue: #1A2F6E;
  --epn-red: #C41E3A;
  --epn-gold: #c9a84c;

  --epn-blue-dark: #0f1f4a;
  --epn-blue-light: #2a4a9e;
  --epn-red-dark: #9e1429;
  --epn-red-light: #e0505a;
  --epn-gold-light: #e0c86a;

  --epn-bg: #f4f5f7;
  --epn-text: #1a1a1a;
  --epn-text-light: #555;
  --epn-white: #fff;
  --epn-border: #ccc;
  --epn-success: #2e7d32;
  --epn-error: var(--epn-red);
  --epn-radius: 6px;
  --epn-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --epn-font: 'Segoe UI', Roboto, Arial, sans-serif;
}
```

## Header

```css
.epn-header {
  background: linear-gradient(135deg, var(--epn-blue), var(--epn-blue-dark));
  color: var(--epn-white);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: var(--epn-shadow);
}

.epn-header h1 {
  font-family: var(--epn-font);
  font-size: 1.5rem;
  margin: 0;
}

.epn-header h1 span {
  color: var(--epn-gold);
}
```

## Formulario

```css
.epn-form {
  background: var(--epn-white);
  padding: 2rem;
  border-radius: var(--epn-radius);
  box-shadow: var(--epn-shadow);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
```

## Inputs

```css
.epn-input {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--epn-border);
  border-radius: var(--epn-radius);
  font-family: var(--epn-font);
  font-size: 0.95rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  box-sizing: border-box;
}

.epn-input:focus {
  border-color: var(--epn-blue);
  outline: none;
  box-shadow: 0 0 0 3px rgba(26, 47, 110, 0.15);
}

.epn-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: var(--epn-text);
  font-size: 0.9rem;
}
```

## Botón principal

```css
.epn-btn {
  background: linear-gradient(135deg, var(--epn-red), var(--epn-red-dark));
  color: var(--epn-white);
  border: none;
  padding: 0.65rem 1.5rem;
  border-radius: var(--epn-radius);
  font-family: var(--epn-font);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}

.epn-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.epn-btn:active {
  transform: translateY(0);
}

.epn-btn--secondary {
  background: var(--epn-blue);
}

.epn-btn--secondary:hover {
  background: var(--epn-blue-dark);
}
```

## Mensajes de éxito y error

```css
.epn-success {
  background: #e8f5e9;
  color: var(--epn-success);
  border: 1px solid #a5d6a7;
  padding: 0.75rem 1rem;
  border-radius: var(--epn-radius);
  font-size: 0.9rem;
}

.epn-error {
  background: #fce4ec;
  color: var(--epn-red-dark);
  border: 1px solid #ef9a9a;
  padding: 0.75rem 1rem;
  border-radius: var(--epn-radius);
  font-size: 0.9rem;
}
```

## Grid de 2 columnas

```css
.epn-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .epn-grid {
    grid-template-columns: 1fr;
  }
}
```
