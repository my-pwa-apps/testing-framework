// Basic structure for a testing framework

class TestFramework {
    tests: Array<Function> = [];

    addTest(test: Function) {
        this.tests.push(test);
    }

    runTests() {
        this.tests.forEach(test => {
            try {
                test();
                console.log('Test passed');
            } catch (e) {
                console.log('Test failed:', e);
            }
        });
    }
}

// Example usage
const framework = new TestFramework();

framework.addTest(() => {
    if (1 + 1 !== 2) throw new Error('Math is broken!');
});

framework.runTests();
