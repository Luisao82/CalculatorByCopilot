/**
 * SimpleTestFramework.js
 * 
 * Framework de pruebas unitarias simple y ligero.
 * Sin dependencias externas.
 */

class TestFramework {
    constructor() {
        this.tests = [];
        this.results = {
            passed: 0,
            failed: 0,
            total: 0
        };
    }

    /**
     * Define una suite de pruebas
     * @param {string} suiteName - Nombre de la suite
     * @param {Function} callback - Función con las pruebas
     */
    describe(suiteName, callback) {
        console.log(`\n📋 Suite: ${suiteName}`);
        console.log('─'.repeat(50));
        
        const suite = {
            name: suiteName,
            tests: []
        };

        // Contexto para las pruebas
        const testContext = {
            it: (testName, testFn) => {
                this._runTest(testName, testFn, suite);
            },
            beforeEach: (fn) => {
                suite.beforeEach = fn;
            },
            afterEach: (fn) => {
                suite.afterEach = fn;
            }
        };

        callback(testContext);
    }

    /**
     * Ejecuta una prueba individual
     * @private
     */
    _runTest(testName, testFn, suite) {
        try {
            // Ejecutar beforeEach si existe
            if (suite.beforeEach) {
                suite.beforeEach();
            }

            testFn(new Assert());

            // Ejecutar afterEach si existe
            if (suite.afterEach) {
                suite.afterEach();
            }

            this.results.passed++;
            console.log(`  ✓ ${testName}`);
        } catch (error) {
            this.results.failed++;
            console.error(`  ✗ ${testName}`);
            console.error(`    Error: ${error.message}`);
        }

        this.results.total++;
    }

    /**
     * Imprime un resumen de las pruebas
     */
    summary() {
        console.log('\n' + '═'.repeat(50));
        console.log(`📊 Resumen de Pruebas`);
        console.log('═'.repeat(50));
        console.log(`Total: ${this.results.total}`);
        console.log(`✓ Pasadas: ${this.results.passed}`);
        console.log(`✗ Fallidas: ${this.results.failed}`);
        
        if (this.results.failed === 0) {
            console.log('\n🎉 ¡Todas las pruebas pasaron!');
        }
        console.log('═'.repeat(50) + '\n');
    }
}

/**
 * Clase para realizar aserciones
 */
class Assert {
    /**
     * Verifica que dos valores sean iguales
     * @param {*} actual - Valor actual
     * @param {*} expected - Valor esperado
     * @param {string} message - Mensaje opcional
     */
    equal(actual, expected, message = '') {
        if (actual !== expected) {
            throw new Error(
                `Expected ${expected} but got ${actual}. ${message}`
            );
        }
    }

    /**
     * Verifica que dos valores sean aproximadamente iguales (para decimales)
     * @param {number} actual - Valor actual
     * @param {number} expected - Valor esperado
     * @param {number} tolerance - Tolerancia
     */
    approximately(actual, expected, tolerance = 0.0001) {
        if (Math.abs(actual - expected) > tolerance) {
            throw new Error(
                `Expected ${expected} but got ${actual} (tolerance: ${tolerance})`
            );
        }
    }

    /**
     * Verifica que una condición sea verdadera
     * @param {boolean} condition - Condición a verificar
     * @param {string} message - Mensaje de error
     */
    isTrue(condition, message = 'Expected true') {
        if (condition !== true) {
            throw new Error(message);
        }
    }

    /**
     * Verifica que una condición sea falsa
     * @param {boolean} condition - Condición a verificar
     * @param {string} message - Mensaje de error
     */
    isFalse(condition, message = 'Expected false') {
        if (condition !== false) {
            throw new Error(message);
        }
    }

    /**
     * Verifica que algo lance un error
     * @param {Function} fn - Función a ejecutar
     * @param {string} message - Mensaje opcional
     */
    throws(fn, message = '') {
        try {
            fn();
            throw new Error(`Expected function to throw an error. ${message}`);
        } catch (error) {
            if (error.message.includes('Expected function to throw')) {
                throw error;
            }
        }
    }

    /**
     * Verifica que un array contenga un elemento
     * @param {Array} array - Array a verificar
     * @param {*} element - Elemento a buscar
     */
    includes(array, element) {
        if (!array.includes(element)) {
            throw new Error(`Expected array to include ${element}`);
        }
    }

    /**
     * Verifica que un objeto tenga una propiedad
     * @param {Object} object - Objeto a verificar
     * @param {string} property - Propiedad a buscar
     */
    hasProperty(object, property) {
        if (!(property in object)) {
            throw new Error(`Expected object to have property "${property}"`);
        }
    }
}

// Crear instancia global
const test = new TestFramework();
