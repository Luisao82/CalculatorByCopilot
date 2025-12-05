/**
 * Display.js
 * 
 * Módulo responsable de actualizar la interfaz visual.
 * Principios SOLID aplicados:
 * - Single Responsibility: Solo gestiona la actualización del DOM
 * - Dependency Inversion: Acepta dependencias inyectadas
 */

class Display {
    /**
     * Constructor
     * @param {string} displayElementId - ID del elemento display
     * @param {string} historyElementId - ID del elemento historial
     */
    constructor(displayElementId, historyElementId) {
        this.displayElement = document.getElementById(displayElementId);
        this.historyElement = document.getElementById(historyElementId);
        
        if (!this.displayElement) {
            throw new Error(`Elemento con ID "${displayElementId}" no encontrado`);
        }
    }

    /**
     * Actualiza el valor mostrado en el display
     * @param {string} value - Valor a mostrar
     */
    updateValue(value) {
        this.displayElement.value = value;
    }

    /**
     * Actualiza el historial mostrado
     * @param {Array} historyArray - Array con el historial
     */
    updateHistory(historyArray) {
        if (historyArray.length === 0) {
            this.historyElement.textContent = '';
            return;
        }

        const lastOperation = historyArray[historyArray.length - 1];
        this.historyElement.textContent = `${lastOperation.expression} = ${lastOperation.result}`;
    }

    /**
     * Limpia el historial del display
     */
    clearHistory() {
        this.historyElement.textContent = '';
    }

    /**
     * Anima una acción visual (feedback para el usuario)
     * @param {HTMLElement} element - Elemento a animar
     */
    animateElement(element) {
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 100);
    }

    /**
     * Muestra un mensaje de error
     * @param {string} message - Mensaje de error
     */
    showError(message) {
        this.displayElement.value = 'Error: ' + message;
        this.displayElement.style.color = '#ff006e';
        
        setTimeout(() => {
            this.displayElement.style.color = '#00d4ff';
            this.displayElement.value = '0';
        }, 2000);
    }
}
