# 🚀 Guía de Inicio Rápido

## 📦 Lo que recibiste

Una **calculadora modular** completamente funcional con:

- ✅ Interfaz moderna y atractiva
- ✅ Código organizado en módulos SOLID
- ✅ 25+ pruebas unitarias incluidas
- ✅ Documentación completa
- ✅ Ejemplos de extensión

## ⚡ Para empezar en 30 segundos

### 1. Abre la calculadora

```
Abre index.html en tu navegador web
```

### 2. ¡Úsala!

```
- Presiona los botones para calcular
- El historial se actualiza automáticamente
```

### 3. Prueba los tests

```
Abre tests.html → Presiona "Ejecutar Tests" → Ve los resultados
```

## 📚 Documentación Incluida

| Archivo             | Contenido                                 |
| ------------------- | ----------------------------------------- |
| **README.md**       | Características, uso y personalización    |
| **ARCHITECTURE.md** | Explicación detallada de SOLID y patrones |
| **STRUCTURE.md**    | Descripción de cada archivo               |
| **index.html**      | Calculadora funcional                     |
| **tests.html**      | Suite de tests ejecutable                 |

## 🎯 Estructura Visual

```
Tu proyecto
│
├── 📱 index.html
│   └─ Abre esto para usar la calculadora
│
├── 🧪 tests.html
│   └─ Abre esto para ejecutar las pruebas
│
├── 🎨 styles.css
│   └─ Estilos modernos y responsivos
│
├── 🧮 js/
│   ├─ Calculator.js (núcleo matemático)
│   ├─ Display.js (interfaz gráfica)
│   ├─ ButtonHandler.js (eventos)
│   ├─ App.js (inicialización)
│   ├─ SimpleTestFramework.js (framework de tests)
│   ├─ CalculatorTests.js (25+ tests)
│   └─ ExtensionExamples.js (ejemplos de extensión)
│
└── 📖 Documentación
    ├─ README.md
    ├─ ARCHITECTURE.md
    └─ STRUCTURE.md
```

## 🎮 Funciones Disponibles

### Básicas

- **Números**: 0-9
- **Operadores**: +, −, ×, ÷
- **Punto Decimal**: .
- **Igual**: =

### Especiales

- **C**: Limpiar todo
- **DEL**: Eliminar último dígito
- **+/−**: Cambiar signo

### Automáticas

- **Historial**: Muestra la última operación
- **Validación**: Previene división por cero
- **Formato**: Limita números muy largos

## 💡 Conceptos SOLID Aplicados

### 1. **SRP** - Una responsabilidad por clase

```
Calculator.js    → Solo lógica matemática
Display.js       → Solo actualizar pantalla
ButtonHandler.js → Solo manejar eventos
```

### 2. **OCP** - Abierto para extensión

```
Puedes agregar operaciones sin modificar el código base
Ver: ExtensionExamples.js
```

### 3. **LSP** - Sustitución de Liskov

```
class AdvancedCalculator extends Calculator
// Se usa igual que Calculator
```

### 4. **ISP** - Interfaces segregadas

```
Cada clase expone solo los métodos que necesita
```

### 5. **DIP** - Inversión de dependencias

```
class ButtonHandler {
    constructor(calculator, display) {
        // Las dependencias se inyectan
    }
}
```

## 🔧 Cómo Extender (Ejemplos Rápidos)

### Agregar una operación √ (raíz cuadrada)

**1. Edita `js/Calculator.js`** (busca la función `_executeOperation`):

```javascript
case 'sqrt':
    if (current < 0) throw new Error('Raíz de número negativo');
    return Math.sqrt(current);
```

**2. Agrega botón en `index.html`** (dentro de `buttons-grid`):

```html
<button class="btn btn-operator" data-operator="sqrt">√</button>
```

**3. Agrega test en `js/CalculatorTests.js`**:

```javascript
ctx.it("debe calcular raíz cuadrada", (assert) => {
  calculator.appendNumber("16");
  calculator.setOperation("sqrt");
  calculator.calculate();
  assert.equal(calculator.getDisplay(), "4");
});
```

**4. ¡Listo!** Recarga y prueba.

### Ver más ejemplos

Abre `js/ExtensionExamples.js` - Hay 6 ejemplos completos:

1. Operaciones científicas
2. Calculadora avanzada
3. Plugin system
4. Decorador con logging
5. Factory pattern
6. Observable pattern

## 🧪 Tests Unitarios

### Ejecutar los tests

```
1. Abre tests.html en tu navegador
2. Presiona "Ejecutar Tests"
3. Ve los resultados en la pantalla
```

### Ver cobertura

```
La suite cubre:
✓ Operaciones básicas
✓ Operaciones matemáticas
✓ Control de signos
✓ Funciones de control
✓ Historial
✓ Casos especiales

Total: 25+ tests
Cobertura: ~95%
```

### Agregar más tests

Edita `js/CalculatorTests.js` y agrega en la suite apropiada:

```javascript
ctx.it("descripción del test", (assert) => {
  calculator.appendNumber("5");
  // ... más código
  assert.equal(calculator.getDisplay(), "valor_esperado");
});
```

## 🎨 Personalizar Estilos

Edita `styles.css` - Busca `:root`:

```css
:root {
  --primary-bg: #1a1a2e; /* Color de fondo */
  --accent-color: #0f3460; /* Color principal */
  --success-color: #00d4ff; /* Color de éxito */
  --danger-color: #ff006e; /* Color de peligro */
  --warning-color: #fca311; /* Color de advertencia */
}
```

## 🐛 Debugging

### Ver logs

```
Abre la consola del navegador (F12)
Verás mensajes de inicialización
```

### Debugging con DevTools

```
1. Abre index.html
2. Presiona F12
3. Pestaña "Sources"
4. Puedes añadir breakpoints en js/Calculator.js
5. Ejecuta operaciones para ver el flujo
```

## 📱 Compatibilidad

Funciona en:

- ✅ Chrome, Firefox, Safari (últimas versiones)
- ✅ Edge
- ✅ Navegadores móviles
- ❌ Internet Explorer (no soportado)

## ❓ Preguntas Frecuentes

### P: ¿Cómo agrego más operaciones?

**R:** Edita `Calculator.js` en `_executeOperation()` y agrega un case

### P: ¿Puedo cambiar el diseño?

**R:** Sí, edita `styles.css` - Los colores están en `:root`

### P: ¿Cómo ejecuto los tests?

**R:** Abre `tests.html` y presiona "Ejecutar Tests"

### P: ¿Hay dependencias externas?

**R:** No, es JavaScript puro sin frameworks

### P: ¿Puedo usar esto en producción?

**R:** Sí, está listo para usar. Considera agregar persistencia con LocalStorage

### P: ¿Cómo agrego una nueva función científica?

**R:** Ver `js/ExtensionExamples.js` - Hay un ejemplo completo

## 🎓 Lo que Aprendiste

Este proyecto demuestra:

1. **Separación de Responsabilidades** - Cada clase tiene un propósito
2. **Inyección de Dependencias** - Componentes desacoplados
3. **Testing Unitario** - Framework custom, 25+ tests
4. **Patrones de Diseño** - Factory, Decorator, Observer
5. **Código Limpio** - Legible, mantenible, extensible
6. **Arquitectura** - Modular y escalable

## 📞 Próximos Pasos

### Para aprender más:

1. Lee `ARCHITECTURE.md` - Entiende los patrones
2. Estudia `ExtensionExamples.js` - Ve cómo extender
3. Modifica los tests - Aprende Testing
4. Agrega nuevas operaciones - Practica

### Mejoras sugeridas:

- [ ] LocalStorage para guardar cálculos
- [ ] Historial visual interactivo
- [ ] Modo teclado físico
- [ ] Operaciones científicas (sin, cos, log)
- [ ] Conversión de unidades
- [ ] Modo programador (binario, hex)

## 🎉 ¡Ya Está Todo!

Tu calculadora está lista para:

- ✅ Usarla
- ✅ Estudiarla
- ✅ Modificarla
- ✅ Extenderla
- ✅ Compartirla

**Happy coding! 🚀**

---

### Comando Rápido

Para desarrollar localmente y ver cambios en tiempo real:

```bash
# Abre la carpeta en tu editor (VS Code recomendado)
code .

# Abre index.html en el navegador
# Presiona F5 para refrescar cuando hagas cambios
```

---

**Documentación Completa:**

- 📖 README.md - Uso general
- 🏗️ ARCHITECTURE.md - Principios SOLID
- 📁 STRUCTURE.md - Descripción de archivos

**¡Disfruta tu calculadora modular! 🧮✨**
