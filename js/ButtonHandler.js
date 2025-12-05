/**
 * ButtonHandler.js
 * 
 * Módulo responsable del manejo de eventos de botones.
 * Principios SOLID aplicados:
 * - Single Responsibility: Solo gestiona eventos de botones
 * - Dependency Inversion: Trabaja con abstracciones (inyección de dependencias)
 * - Liskov Substitution: Los eventos se manejan de forma polimórfica
 */

class ButtonHandler {
    /**
     * Constructor
     * @param {Calculator} calculator - Instancia de la calculadora
     * @param {Display} display - Instancia del display
     */
    constructor(calculator, display) {
        this.calculator = calculator;
        this.display = display;
        this.buttons = document.querySelectorAll('.btn');
    }

    /**
     * Inicializa los event listeners de los botones
     */
    initialize() {
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => this._handleButtonClick(e));
        });
    }

    /**
     * Maneja el clic en un botón
     * @private
     * @param {Event} event - Evento del clic
     */
    _handleButtonClick(event) {
        const button = event.target;
        const action = button.getAttribute('data-action');
        const number = button.getAttribute('data-number');
        const operator = button.getAttribute('data-operator');

        try {
            this.display.animateElement(button);

            if (number !== null) {
                this._handleNumber(number);
            } else if (operator !== null) {
                this._handleOperator(operator);
            } else if (action !== null) {
                this._handleAction(action);
            }

            this.display.updateValue(this.calculator.getDisplay());
            this.display.updateHistory(this.calculator.getHistory());
        } catch (error) {
            this.display.showError(error.message);
            this.calculator.clear();
        }
    }

    /**
     * Maneja la entrada de números
     * @private
     * @param {string} number - Número a agregar
     */
    _handleNumber(number) {
        this.calculator.appendNumber(number);
    }

    /**
     * Maneja los operadores matemáticos
     * @private
     * @param {string} operator - Operador a usar
     */
    _handleOperator(operator) {
        this.calculator.setOperation(operator);
    }

    /**
     * Maneja las acciones especiales (Clear, Delete, etc.)
     * @private
     * @param {string} action - Acción a realizar
     */
    _handleAction(action) {
        switch (action) {
            case 'clear':
                this.calculator.clear();
                this.display.clearHistory();
                break;
            case 'delete':
                this.calculator.deleteLast();
                break;
            case 'toggle-sign':
                this.calculator.toggleSign();
                break;
            case 'equals':
                this.calculator.calculate();
                break;
            default:
                throw new Error(`Acción no reconocida: ${action}`);
        }
    }
}
