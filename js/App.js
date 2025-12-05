/**
 * App.js
 * 
 * Módulo principal que orquesta la aplicación.
 * Principios SOLID aplicados:
 * - Single Responsibility: Coordina la inicialización
 * - Dependency Injection: Inyecta dependencias en los módulos
 */

class App {
    /**
     * Constructor
     */
    constructor() {
        this.calculator = null;
        this.display = null;
        this.buttonHandler = null;
    }

    /**
     * Inicializa la aplicación
     */
    initialize() {
        try {
            // Inyección de dependencias
            this.calculator = new Calculator();
            this.display = new Display('display', 'history');
            this.buttonHandler = new ButtonHandler(this.calculator, this.display);

            // Inicializar handlers
            this.buttonHandler.initialize();

            // Actualizar display inicial
            this.display.updateValue(this.calculator.getDisplay());

            console.log('✓ Aplicación inicializada correctamente');
        } catch (error) {
            console.error('✗ Error al inicializar la aplicación:', error);
            alert('Error al cargar la calculadora. Por favor, recarga la página.');
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.initialize();
});
