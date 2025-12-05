# 🧮 Calculadora Modular - JavaScript Puro

Una calculadora moderna desarrollada siguiendo los principios **SOLID**, con una interfaz intuitiva y código completamente modularizado.

## 📋 Características

✅ **Interfaz Moderna** - Diseño oscuro y atractivo con animaciones fluidas  
✅ **Código Modular** - Separación clara de responsabilidades  
✅ **Principios SOLID** - Arquitectura extensible y mantenible  
✅ **Tests Unitarios** - Suite completa de pruebas incluida  
✅ **Sin Frameworks** - JavaScript puro, sin dependencias externas  
✅ **Historial de Operaciones** - Seguimiento de cálculos realizados  
✅ **Responsive Design** - Compatible con dispositivos móviles  

## 🗂️ Estructura del Proyecto

```
pruebaGitHub/
├── index.html              # Interfaz principal de la calculadora
├── tests.html              # Suite de tests ejecutable
├── styles.css              # Estilos CSS modernos
└── js/
    ├── Calculator.js       # Lógica de cálculo (núcleo)
    ├── Display.js          # Gestión del DOM y visualización
    ├── ButtonHandler.js    # Manejo de eventos de botones
    ├── App.js              # Orquestador de la aplicación
    ├── SimpleTestFramework.js  # Framework de tests personalizado
    └── CalculatorTests.js  # Suite de pruebas unitarias
```

## 🎯 Principios SOLID Aplicados

### 1. **Single Responsibility Principle (SRP)**
Cada módulo tiene una única responsabilidad:

- **`Calculator.js`**: Solo lógica matemática
- **`Display.js`**: Solo actualización del DOM
- **`ButtonHandler.js`**: Solo manejo de eventos
- **`App.js`**: Solo orquestación de inicio

```javascript
// ✓ Bien: Una sola responsabilidad
class Calculator {
    calculate() { /* lógica matemática */ }
}

class Display {
    updateValue(value) { /* actualizar DOM */ }
}
```

### 2. **Open/Closed Principle (OCP)**
El código está abierto para extensión pero cerrado para modificación:

```javascript
// Fácil de extender con nuevas operaciones
_executeOperation(prev, current, op) {
    switch (op) {
        case '+': return prev + current;
        case '-': return prev - current;
        case '*': return prev * current;
        case '/': return prev / current;
        // Agregar sqrt, sin, cos, etc. sin modificar el resto
    }
}
```

### 3. **Liskov Substitution Principle (LSP)**
Los componentes son intercambiables:

```javascript
// La interfaz es consistente
class Display {
    updateValue(value) { /* ... */ }
}

// Cualquier Display compatible puede usarse
class Display2D extends Display { /* ... */ }
```

### 4. **Interface Segregation Principle (ISP)**
Interfaces pequeñas y específicas:

```javascript
// Cada método cumple una función clara
Calculator {
    appendNumber(number)
    setOperation(operator)
    calculate()
    clear()
    deleteLast()
}
```

### 5. **Dependency Inversion Principle (DIP)**
Las clases dependen de abstracciones, no de implementaciones concretas:

```javascript
// Inyección de dependencias
class ButtonHandler {
    constructor(calculator, display) {
        // Recibe instancias inyectadas
        this.calculator = calculator;
        this.display = display;
    }
}

// En App.js
const calculator = new Calculator();
const display = new Display('display', 'history');
const buttonHandler = new ButtonHandler(calculator, display);
```

## 🚀 Uso

### Ejecutar la Calculadora

1. Abre `index.html` en tu navegador
2. ¡Disfruta calculando!

### Ejecutar los Tests

1. Abre `tests.html` en tu navegador
2. Presiona el botón "Ejecutar Tests"
3. Visualiza los resultados en la consola

## 🧪 Suite de Tests

La aplicación incluye 25+ tests unitarios que cubren:

- ✓ Operaciones básicas (suma, resta, multiplicación, división)
- ✓ Manejo de decimales
- ✓ Control de errores (división por cero)
- ✓ Funciones especiales (limpiar, eliminar, cambiar signo)
- ✓ Historial de operaciones
- ✓ Casos especiales y números grandes

### Framework de Tests Personalizado

```javascript
test.describe('Suite de Pruebas', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe sumar correctamente', (assert) => {
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('3');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '8');
    });
});
```

## 📚 Documentación de API

### Calculator

```javascript
const calc = new Calculator();

// Métodos públicos
calc.appendNumber(number)      // Agrega un número
calc.setOperation(operator)    // Establece una operación (+, -, *, /)
calc.calculate()               // Realiza el cálculo
calc.clear()                   // Limpia todo
calc.deleteLast()              // Elimina el último carácter
calc.toggleSign()              // Cambia el signo
calc.getDisplay()              // Obtiene el valor actual
calc.getHistory()              // Obtiene el historial
calc.getLastOperation()        // Obtiene la última operación
calc.clearHistory()            // Limpia el historial
```

### Display

```javascript
const display = new Display('displayElementId', 'historyElementId');

// Métodos públicos
display.updateValue(value)     // Actualiza el valor mostrado
display.updateHistory(array)   // Actualiza el historial
display.clearHistory()         // Limpia el historial
display.showError(message)     // Muestra un error
display.animateElement(element) // Anima un elemento
```

### ButtonHandler

```javascript
const handler = new ButtonHandler(calculator, display);

// Métodos públicos
handler.initialize()           // Inicializa los event listeners
```

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-bg: #1a1a2e;
    --accent-color: #0f3460;
    --success-color: #00d4ff;
    --danger-color: #ff006e;
    --warning-color: #fca311;
}
```

### Agregar Nuevas Operaciones

1. Edita `_executeOperation()` en `Calculator.js`:

```javascript
_executeOperation(prev, current, op) {
    switch (op) {
        case 'sqrt':
            return Math.sqrt(current);
        case '^':
            return Math.pow(prev, current);
        // ... más operaciones
    }
}
```

2. Agrega un botón en `index.html`:

```html
<button class="btn btn-operator" data-operator="^">^</button>
```

## 🔄 Flujo de Ejecución

```
1. DOMContentLoaded
   ↓
2. App.initialize()
   ├─ new Calculator()
   ├─ new Display()
   ├─ new ButtonHandler()
   └─ buttonHandler.initialize()
   ↓
3. Usuario interactúa con botones
   ↓
4. ButtonHandler captura el evento
   ↓
5. Calculator procesa la lógica
   ↓
6. Display actualiza la interfaz
```

## 🏗️ Extensibilidad

El código está diseñado para ser fácilmente extensible:

### Agregar un Nuevo Módulo

```javascript
// Math.js - Operaciones matemáticas avanzadas
class MathOperations {
    static square(num) { return num * num; }
    static sqrt(num) { return Math.sqrt(num); }
    static pow(base, exp) { return Math.pow(base, exp); }
}
```

### Integrar en Calculator

```javascript
class Calculator {
    _executeOperation(prev, current, op) {
        // ... operaciones básicas ...
        case 'sqrt':
            return MathOperations.sqrt(current);
        case '^':
            return MathOperations.pow(prev, current);
    }
}
```

## 🐛 Debugging

Abre la consola del navegador (F12) para ver:
- Logs de inicialización
- Resultados de tests
- Errores y excepciones

## 📱 Compatibilidad

- ✓ Chrome/Edge (últimas versiones)
- ✓ Firefox (últimas versiones)
- ✓ Safari (iOS 12+)
- ✓ Dispositivos móviles

## 📄 Licencia

Proyecto educativo - Libre para usar y modificar

## 🎓 Aprendizajes Clave

Este proyecto demuestra:

1. **Separación de responsabilidades** - Cada clase tiene un propósito claro
2. **Inyección de dependencias** - Componentes desacoplados y testables
3. **Patrones de diseño** - MVC parcial, Factory, Observer
4. **Testing unitario** - Framework custom sin dependencias
5. **DOM puro** - Sin jQuery ni frameworks frontend
6. **CSS moderno** - Variables, Grid, Flexbox
7. **Accesibilidad** - aria-labels y atributos semánticos

## 🚀 Próximas Mejoras

- [ ] LocalStorage para guardar historial
- [ ] Operaciones científicas (sin, cos, log, etc.)
- [ ] Soporte para teclado físico
- [ ] Modo oscuro/claro
- [ ] Historial visual interactivo
- [ ] Conversión de unidades
- [ ] Modo programador (binario, hexadecimal)

---

**Creado con ❤️ siguiendo principios SOLID**
