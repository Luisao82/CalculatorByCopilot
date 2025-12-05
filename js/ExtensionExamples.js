/**
 * ExtensionExamples.js
 * 
 * Ejemplos de cómo extender la calculadora manteniendo los principios SOLID
 * Este archivo demuestra patrones de extensibilidad sin modificar el código base
 */

// ============================================================================
// EJEMPLO 1: Agregar Operaciones Científicas
// ============================================================================

class ScientificOperations {
    /**
     * Realiza operaciones científicas
     */
    static execute(operation, ...args) {
        switch (operation) {
            case 'sqrt':
                return Math.sqrt(args[0]);
            case 'pow':
                return Math.pow(args[0], args[1]);
            case 'sin':
                return Math.sin(args[0]);
            case 'cos':
                return Math.cos(args[0]);
            case 'tan':
                return Math.tan(args[0]);
            case 'log':
                return Math.log10(args[0]);
            case 'ln':
                return Math.log(args[0]);
            case 'factorial':
                return this._factorial(args[0]);
            default:
                throw new Error(`Operación científica no reconocida: ${operation}`);
        }
    }

    /**
     * Calcula el factorial de un número
     * @private
     */
    static _factorial(n) {
        if (n < 0) throw new Error('Factorial no definido para números negativos');
        if (n === 0 || n === 1) return 1;
        return n * this._factorial(n - 1);
    }
}

// Uso:
// const result = ScientificOperations.execute('sqrt', 16); // 4
// const result = ScientificOperations.execute('factorial', 5); // 120

// ============================================================================
// EJEMPLO 2: Extender Calculator con Operaciones Científicas
// ============================================================================

class AdvancedCalculator extends Calculator {
    /**
     * Realiza una operación científica en el valor actual
     */
    applyScientificOperation(operation) {
        try {
            const current = parseFloat(this.displayValue);
            const result = ScientificOperations.execute(operation, current);
            this.displayValue = this._formatResult(result);
            
            // Guardar en historial
            this.history.push({
                expression: `${operation}(${current})`,
                result: this.displayValue
            });
        } catch (error) {
            throw new Error(`Error en operación científica: ${error.message}`);
        }
    }

    /**
     * Calcula el factorial del número actual
     */
    factorial() {
        this.applyScientificOperation('factorial');
    }

    /**
     * Calcula la raíz cuadrada del número actual
     */
    sqrt() {
        this.applyScientificOperation('sqrt');
    }
}

// Uso:
// const calc = new AdvancedCalculator();
// calc.appendNumber('16');
// calc.sqrt(); // display: "4"

// ============================================================================
// EJEMPLO 3: Sistema de Plugins para Operaciones Personalizadas
// ============================================================================

class OperationPlugin {
    /**
     * Interfaz base para plugins de operaciones
     */
    getName() {
        throw new Error('Plugin debe implementar getName()');
    }

    execute(value) {
        throw new Error('Plugin debe implementar execute()');
    }
}

class ConversionPlugin extends OperationPlugin {
    /**
     * Plugin para conversión de unidades
     */
    constructor() {
        super();
        this.conversions = {
            'C2F': (c) => (c * 9/5) + 32, // Celsius a Fahrenheit
            'F2C': (f) => (f - 32) * 5/9, // Fahrenheit a Celsius
            'KG2LB': (kg) => kg * 2.20462, // Kilogramos a Libras
            'LB2KG': (lb) => lb / 2.20462, // Libras a Kilogramos
            'M2FT': (m) => m * 3.28084,   // Metros a Pies
            'FT2M': (ft) => ft / 3.28084  // Pies a Metros
        };
    }

    getName() {
        return 'Conversión de Unidades';
    }

    execute(value, conversionType) {
        if (!this.conversions[conversionType]) {
            throw new Error(`Conversión no soportada: ${conversionType}`);
        }
        return this.conversions[conversionType](value);
    }

    getSupportedConversions() {
        return Object.keys(this.conversions);
    }
}

class PluginManager {
    /**
     * Gestor de plugins para operaciones personalizadas
     */
    constructor() {
        this.plugins = [];
    }

    registerPlugin(plugin) {
        if (!(plugin instanceof OperationPlugin)) {
            throw new Error('El plugin debe extender OperationPlugin');
        }
        this.plugins.push(plugin);
        console.log(`Plugin registrado: ${plugin.getName()}`);
    }

    executePlugin(pluginIndex, value, ...args) {
        if (pluginIndex >= this.plugins.length) {
            throw new Error(`Plugin ${pluginIndex} no encontrado`);
        }
        return this.plugins[pluginIndex].execute(value, ...args);
    }

    getPlugins() {
        return this.plugins.map(p => p.getName());
    }
}

// Uso:
// const manager = new PluginManager();
// const conversionPlugin = new ConversionPlugin();
// manager.registerPlugin(conversionPlugin);
// const result = manager.executePlugin(0, 0, 'C2F'); // 32 (0°C = 32°F)

// ============================================================================
// EJEMPLO 4: Decorador para Logging de Operaciones
// ============================================================================

class CalculatorWithLogging {
    /**
     * Decorador que agrega logging a la calculadora
     */
    constructor(calculator) {
        this.calculator = calculator;
        this.logs = [];
    }

    appendNumber(number) {
        this.calculator.appendNumber(number);
        this._log(`Número agregado: ${number}`);
    }

    setOperation(operator) {
        this.calculator.setOperation(operator);
        this._log(`Operación establecida: ${operator}`);
    }

    calculate() {
        const display = this.calculator.getDisplay();
        this.calculator.calculate();
        this._log(`Cálculo realizado. Resultado: ${this.calculator.getDisplay()}`);
    }

    clear() {
        this.calculator.clear();
        this._log('Calculadora limpiada');
    }

    deleteLast() {
        this.calculator.deleteLast();
        this._log('Último carácter eliminado');
    }

    toggleSign() {
        this.calculator.toggleSign();
        this._log(`Signo cambiado. Nuevo valor: ${this.calculator.getDisplay()}`);
    }

    getDisplay() {
        return this.calculator.getDisplay();
    }

    getHistory() {
        return this.calculator.getHistory();
    }

    getLogs() {
        return this.logs;
    }

    _log(message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `[${timestamp}] ${message}`;
        this.logs.push(logEntry);
        console.log(logEntry);
    }
}

// Uso:
// const calc = new Calculator();
// const loggedCalc = new CalculatorWithLogging(calc);
// loggedCalc.appendNumber('5');
// loggedCalc.setOperation('+');
// loggedCalc.appendNumber('3');
// loggedCalc.calculate();
// console.log(loggedCalc.getLogs());

// ============================================================================
// EJEMPLO 5: Factory Pattern para Crear Calculadoras Especializadas
// ============================================================================

class CalculatorFactory {
    /**
     * Crea diferentes tipos de calculadoras
     */
    static createBasicCalculator() {
        return new Calculator();
    }

    static createScientificCalculator() {
        return new AdvancedCalculator();
    }

    static createLoggingCalculator() {
        return new CalculatorWithLogging(new Calculator());
    }

    static createFullFeaturedCalculator() {
        const calc = new AdvancedCalculator();
        const logged = new CalculatorWithLogging(calc);
        const manager = new PluginManager();
        manager.registerPlugin(new ConversionPlugin());
        
        return {
            calculator: logged,
            pluginManager: manager
        };
    }
}

// Uso:
// const scientificCalc = CalculatorFactory.createScientificCalculator();
// const featured = CalculatorFactory.createFullFeaturedCalculator();

// ============================================================================
// EJEMPLO 6: Observer Pattern para Notificaciones
// ============================================================================

class CalculatorObserver {
    /**
     * Interfaz para observadores de la calculadora
     */
    onValueChanged(newValue) {
        throw new Error('Observer debe implementar onValueChanged()');
    }

    onOperationPerformed(operation) {
        throw new Error('Observer debe implementar onOperationPerformed()');
    }
}

class ValidationObserver extends CalculatorObserver {
    /**
     * Observador que valida operaciones
     */
    onValueChanged(newValue) {
        console.log(`Valor cambió a: ${newValue}`);
    }

    onOperationPerformed(operation) {
        console.log(`Operación realizada: ${operation.expression} = ${operation.result}`);
    }
}

class ObservableCalculator extends Calculator {
    /**
     * Calculadora con soporte para observadores
     */
    constructor() {
        super();
        this.observers = [];
    }

    subscribe(observer) {
        if (!(observer instanceof CalculatorObserver)) {
            throw new Error('El observador debe extender CalculatorObserver');
        }
        this.observers.push(observer);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(o => o !== observer);
    }

    notifyValueChanged() {
        this.observers.forEach(obs => obs.onValueChanged(this.displayValue));
    }

    notifyOperationPerformed() {
        if (this.history.length > 0) {
            const lastOp = this.history[this.history.length - 1];
            this.observers.forEach(obs => obs.onOperationPerformed(lastOp));
        }
    }

    appendNumber(number) {
        super.appendNumber(number);
        this.notifyValueChanged();
    }

    calculate() {
        super.calculate();
        this.notifyOperationPerformed();
    }
}

// Uso:
// const calc = new ObservableCalculator();
// const observer = new ValidationObserver();
// calc.subscribe(observer);
// calc.appendNumber('5'); // Notifica al observador

// ============================================================================
// TESTS PARA EXTENSIONES
// ============================================================================

console.log('='.repeat(60));
console.log('EJEMPLOS DE EXTENSIÓN - Calculadora Modular');
console.log('='.repeat(60));

console.log('\n1. Operaciones Científicas:');
try {
    console.log(`   √16 = ${ScientificOperations.execute('sqrt', 16)}`);
    console.log(`   5! = ${ScientificOperations.execute('factorial', 5)}`);
    console.log(`   2^3 = ${ScientificOperations.execute('pow', 2, 3)}`);
} catch (e) {
    console.error(`   Error: ${e.message}`);
}

console.log('\n2. Calculadora Avanzada:');
try {
    const advCalc = new AdvancedCalculator();
    advCalc.appendNumber('9');
    advCalc.sqrt();
    console.log(`   √9 = ${advCalc.getDisplay()}`);
} catch (e) {
    console.error(`   Error: ${e.message}`);
}

console.log('\n3. Plugin Manager con Conversiones:');
try {
    const manager = new PluginManager();
    const convPlugin = new ConversionPlugin();
    manager.registerPlugin(convPlugin);
    
    const celsius = 25;
    const fahrenheit = manager.executePlugin(0, celsius, 'C2F');
    console.log(`   ${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
} catch (e) {
    console.error(`   Error: ${e.message}`);
}

console.log('\n4. Calculadora con Logging:');
try {
    const simpleCalc = new Calculator();
    const loggedCalc = new CalculatorWithLogging(simpleCalc);
    loggedCalc.appendNumber('10');
    loggedCalc.setOperation('+');
    loggedCalc.appendNumber('5');
    loggedCalc.calculate();
    console.log(`   Resultado: ${loggedCalc.getDisplay()}`);
    console.log(`   Operaciones registradas: ${loggedCalc.getLogs().length}`);
} catch (e) {
    console.error(`   Error: ${e.message}`);
}

console.log('\n5. Factory Pattern:');
try {
    const basic = CalculatorFactory.createBasicCalculator();
    const scientific = CalculatorFactory.createScientificCalculator();
    console.log(`   ✓ Calculadora Básica creada`);
    console.log(`   ✓ Calculadora Científica creada`);
} catch (e) {
    console.error(`   Error: ${e.message}`);
}

console.log('\n' + '='.repeat(60));
console.log('✓ Ejemplos de extensión completados');
console.log('='.repeat(60) + '\n');
