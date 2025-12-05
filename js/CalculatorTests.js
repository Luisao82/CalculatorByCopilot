/**
 * CalculatorTests.js
 * 
 * Suite de pruebas unitarias para la clase Calculator
 */

// Asegurarse de que el framework está disponible
if (typeof TestFramework === 'undefined') {
    throw new Error('SimpleTestFramework.js debe ser cargado primero');
}

test.describe('Calculator - Operaciones Básicas', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe inicializar con valor "0"', (assert) => {
        assert.equal(calculator.getDisplay(), '0');
    });

    ctx.it('debe agregar números correctamente', (assert) => {
        calculator.appendNumber('5');
        assert.equal(calculator.getDisplay(), '5');
        
        calculator.appendNumber('3');
        assert.equal(calculator.getDisplay(), '53');
    });

    ctx.it('debe manejar el punto decimal', (assert) => {
        calculator.appendNumber('3');
        calculator.appendNumber('.');
        calculator.appendNumber('1');
        assert.equal(calculator.getDisplay(), '3.1');
    });

    ctx.it('no debe permitir múltiples puntos decimales', (assert) => {
        calculator.appendNumber('3');
        calculator.appendNumber('.');
        calculator.appendNumber('1');
        calculator.appendNumber('.');
        assert.equal(calculator.getDisplay(), '3.1');
    });

    ctx.it('debe reemplazar "0" al agregar el primer número', (assert) => {
        calculator.appendNumber('5');
        assert.equal(calculator.getDisplay(), '5');
    });
});

test.describe('Calculator - Operaciones Matemáticas', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe sumar dos números correctamente', (assert) => {
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('3');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '8');
    });

    ctx.it('debe restar dos números correctamente', (assert) => {
        calculator.appendNumber('10');
        calculator.setOperation('-');
        calculator.appendNumber('4');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '6');
    });

    ctx.it('debe multiplicar dos números correctamente', (assert) => {
        calculator.appendNumber('7');
        calculator.setOperation('*');
        calculator.appendNumber('8');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '56');
    });

    ctx.it('debe dividir dos números correctamente', (assert) => {
        calculator.appendNumber('20');
        calculator.setOperation('/');
        calculator.appendNumber('4');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '5');
    });

    ctx.it('debe lanzar error al dividir por cero', (assert) => {
        calculator.appendNumber('5');
        calculator.setOperation('/');
        calculator.appendNumber('0');
        assert.throws(() => {
            calculator.calculate();
        }, 'División por cero');
    });

    ctx.it('debe manejar operaciones encadenadas', (assert) => {
        calculator.appendNumber('10');
        calculator.setOperation('+');
        calculator.appendNumber('5');
        calculator.setOperation('*');
        // Después de setOperation, debe calcular 10 + 5 = 15
        assert.equal(parseFloat(calculator.getDisplay()), 15);
    });

    ctx.it('debe manejar números decimales', (assert) => {
        calculator.appendNumber('5');
        calculator.appendNumber('.');
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('2');
        calculator.appendNumber('.');
        calculator.appendNumber('5');
        calculator.calculate();
        assert.equal(calculator.getDisplay(), '8');
    });
});

test.describe('Calculator - Control de Signos', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe cambiar el signo de un número positivo', (assert) => {
        calculator.appendNumber('5');
        calculator.toggleSign();
        assert.equal(calculator.getDisplay(), '-5');
    });

    ctx.it('debe cambiar el signo de un número negativo', (assert) => {
        calculator.appendNumber('5');
        calculator.toggleSign();
        calculator.toggleSign();
        assert.equal(calculator.getDisplay(), '5');
    });

    ctx.it('debe manejar el cambio de signo en cero', (assert) => {
        calculator.toggleSign();
        assert.equal(calculator.getDisplay(), '-0');
    });
});

test.describe('Calculator - Funciones de Control', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe limpiar la calculadora', (assert) => {
        calculator.appendNumber('5');
        calculator.appendNumber('3');
        calculator.clear();
        assert.equal(calculator.getDisplay(), '0');
    });

    ctx.it('debe eliminar el último carácter', (assert) => {
        calculator.appendNumber('5');
        calculator.appendNumber('3');
        calculator.deleteLast();
        assert.equal(calculator.getDisplay(), '5');
    });

    ctx.it('debe establecer "0" al eliminar el único dígito', (assert) => {
        calculator.appendNumber('5');
        calculator.deleteLast();
        assert.equal(calculator.getDisplay(), '0');
    });

    ctx.it('debe eliminar decimales correctamente', (assert) => {
        calculator.appendNumber('5');
        calculator.appendNumber('.');
        calculator.deleteLast();
        assert.equal(calculator.getDisplay(), '5');
    });
});

test.describe('Calculator - Historial', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe guardar operaciones en el historial', (assert) => {
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('3');
        calculator.calculate();
        
        const history = calculator.getHistory();
        assert.equal(history.length, 1);
    });

    ctx.it('debe registrar la expresión correcta en el historial', (assert) => {
        calculator.appendNumber('10');
        calculator.setOperation('+');
        calculator.appendNumber('5');
        calculator.calculate();
        
        const history = calculator.getHistory();
        assert.equal(history[0].expression, '10 + 5');
        assert.equal(history[0].result, '15');
    });

    ctx.it('debe mantener múltiples operaciones en el historial', (assert) => {
        // Primera operación
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('3');
        calculator.calculate();
        
        // Segunda operación
        calculator.appendNumber('2');
        calculator.setOperation('*');
        calculator.appendNumber('4');
        calculator.calculate();
        
        const history = calculator.getHistory();
        assert.equal(history.length, 2);
    });

    ctx.it('debe obtener la última operación del historial', (assert) => {
        calculator.appendNumber('7');
        calculator.setOperation('-');
        calculator.appendNumber('2');
        calculator.calculate();
        
        const lastOp = calculator.getLastOperation();
        assert.hasProperty(lastOp, 'expression');
        assert.hasProperty(lastOp, 'result');
    });

    ctx.it('debe limpiar el historial', (assert) => {
        calculator.appendNumber('5');
        calculator.setOperation('+');
        calculator.appendNumber('3');
        calculator.calculate();
        
        calculator.clearHistory();
        assert.equal(calculator.getHistory().length, 0);
    });
});

test.describe('Calculator - Casos Especiales', (ctx) => {
    let calculator;

    ctx.beforeEach(() => {
        calculator = new Calculator();
    });

    ctx.it('debe manejar operaciones con números muy grandes', (assert) => {
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.setOperation('*');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.appendNumber('9');
        calculator.calculate();
        
        const result = parseFloat(calculator.getDisplay());
        assert.approximately(result, 99999 * 99999, 1);
    });

    ctx.it('debe formatear resultados largos', (assert) => {
        calculator.appendNumber('1');
        calculator.setOperation('/');
        calculator.appendNumber('3');
        calculator.calculate();
        
        const result = calculator.getDisplay();
        // Debe tener máximo 10 dígitos significativos
        assert.isTrue(result.length <= 12, 'Resultado muy largo');
    });
});

// Ejecutar resumen de pruebas
setTimeout(() => {
    test.summary();
}, 100);
