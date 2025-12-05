/**
 * Calculator.js
 * 
 * Módulo responsable de la lógica de cálculo.
 * Principios SOLID aplicados:
 * - Single Responsibility: Solo realiza operaciones matemáticas
 * - Open/Closed: Fácil de extender con nuevas operaciones
 */

class Calculator {
    constructor() {
        this.displayValue = '0';
        this.previousValue = null;
        this.operation = null;
        this.shouldResetDisplay = false;
        this.history = [];
    }

    /**
     * Agrega un número al display
     * @param {string} number - Número a agregar
     */
    appendNumber(number) {
        if (number === '.' && this.displayValue.includes('.')) {
            return; // Evita múltiples puntos decimales
        }

        if (this.shouldResetDisplay) {
            this.displayValue = number;
            this.shouldResetDisplay = false;
        } else {
            this.displayValue = this.displayValue === '0' ? number : this.displayValue + number;
        }
    }

    /**
     * Establece una operación matemática
     * @param {string} operator - Operador: +, -, *, /
     */
    setOperation(operator) {
        if (this.operation !== null) {
            this.calculate();
        }

        this.previousValue = parseFloat(this.displayValue);
        this.operation = operator;
        this.shouldResetDisplay = true;
    }

    /**
     * Realiza el cálculo basado en la operación establecida
     */
    calculate() {
        if (this.operation === null || this.previousValue === null) {
            return;
        }

        const current = parseFloat(this.displayValue);
        const result = this._executeOperation(this.previousValue, current, this.operation);
        
        // Guarda el historial
        this.history.push({
            expression: `${this.previousValue} ${this.operation} ${current}`,
            result: result
        });

        this.displayValue = this._formatResult(result);
        this.operation = null;
        this.previousValue = null;
        this.shouldResetDisplay = true;
    }

    /**
     * Ejecuta la operación matemática
     * @private
     * @param {number} prev - Valor anterior
     * @param {number} current - Valor actual
     * @param {string} op - Operador
     * @returns {number} Resultado de la operación
     */
    _executeOperation(prev, current, op) {
        switch (op) {
            case '+':
                return prev + current;
            case '-':
                return prev - current;
            case '*':
                return prev * current;
            case '/':
                if (current === 0) {
                    throw new Error('División por cero no permitida');
                }
                return prev / current;
            default:
                return current;
        }
    }

    /**
     * Formatea el resultado para evitar números muy largos
     * @private
     * @param {number} result - Resultado a formatear
     * @returns {string} Resultado formateado
     */
    _formatResult(result) {
        // Limita a 10 dígitos significativos
        return parseFloat(result.toPrecision(10)).toString();
    }

    /**
     * Limpia la calculadora
     */
    clear() {
        this.displayValue = '0';
        this.previousValue = null;
        this.operation = null;
        this.shouldResetDisplay = false;
    }

    /**
     * Elimina el último carácter
     */
    deleteLast() {
        if (this.displayValue.length === 1) {
            this.displayValue = '0';
        } else {
            this.displayValue = this.displayValue.slice(0, -1);
        }
    }

    /**
     * Cambia el signo del número actual
     */
    toggleSign() {
        const num = parseFloat(this.displayValue);
        this.displayValue = (-num).toString();
    }

    /**
     * Obtiene el valor actual del display
     * @returns {string} Valor del display
     */
    getDisplay() {
        return this.displayValue;
    }

    /**
     * Obtiene el historial de operaciones
     * @returns {Array} Array con el historial
     */
    getHistory() {
        return this.history;
    }

    /**
     * Limpia el historial
     */
    clearHistory() {
        this.history = [];
    }

    /**
     * Obtiene la última operación del historial
     * @returns {Object|null} Última operación o null si no hay historial
     */
    getLastOperation() {
        return this.history.length > 0 ? this.history[this.history.length - 1] : null;
    }
}
