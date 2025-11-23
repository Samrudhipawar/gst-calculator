// GST Calculator Test Suite

console.log('=== GST Calculator Test Suite ===\n');

// Test Data
const testCases = {
    addGST: [
        { base: 1000, rate: 5, expectedGST: 50, expectedTotal: 1050 },
        { base: 1000, rate: 12, expectedGST: 120, expectedTotal: 1120 },
        { base: 1000, rate: 18, expectedGST: 180, expectedTotal: 1180 },
        { base: 1000, rate: 28, expectedGST: 280, expectedTotal: 1280 },
        { base: 5000, rate: 18, expectedGST: 900, expectedTotal: 5900 },
        { base: 100.50, rate: 18, expectedGST: 18.09, expectedTotal: 118.59 },
        { base: 12345.67, rate: 28, expectedGST: 3456.79, expectedTotal: 15802.46 }
    ],
    removeGST: [
        { total: 1050, rate: 5, expectedBase: 1000, expectedGST: 50 },
        { total: 1120, rate: 12, expectedBase: 1000, expectedGST: 120 },
        { total: 1180, rate: 18, expectedBase: 1000, expectedGST: 180 },
        { total: 1280, rate: 28, expectedBase: 1000, expectedGST: 280 },
        { total: 5900, rate: 18, expectedBase: 5000, expectedGST: 900 },
        { total: 118.59, rate: 18, expectedBase: 100.50, expectedGST: 18.09 }
    ]
};

// Helper function to compare floating point numbers
function isClose(a, b, tolerance = 0.01) {
    return Math.abs(a - b) < tolerance;
}

// Test Add GST Function
function testAddGST() {
    console.log('--- Testing Add GST Calculation ---');
    let passed = 0;
    let failed = 0;

    testCases.addGST.forEach((test, index) => {
        const gstAmount = (test.base * test.rate) / 100;
        const total = test.base + gstAmount;
        
        const gstMatch = isClose(parseFloat(gstAmount.toFixed(2)), test.expectedGST);
        const totalMatch = isClose(parseFloat(total.toFixed(2)), test.expectedTotal);
        
        if (gstMatch && totalMatch) {
            console.log(`✓ Test ${index + 1} PASSED: Base ₹${test.base} @ ${test.rate}% = GST ₹${gstAmount.toFixed(2)}, Total ₹${total.toFixed(2)}`);
            passed++;
        } else {
            console.log(`✗ Test ${index + 1} FAILED: Base ₹${test.base} @ ${test.rate}%`);
            console.log(`  Expected: GST ₹${test.expectedGST}, Total ₹${test.expectedTotal}`);
            console.log(`  Got: GST ₹${gstAmount.toFixed(2)}, Total ₹${total.toFixed(2)}`);
            failed++;
        }
    });

    console.log(`\nAdd GST Results: ${passed} passed, ${failed} failed\n`);
    return { passed, failed };
}

// Test Remove GST Function
function testRemoveGST() {
    console.log('--- Testing Remove GST Calculation ---');
    let passed = 0;
    let failed = 0;

    testCases.removeGST.forEach((test, index) => {
        const baseAmount = test.total / (1 + test.rate / 100);
        const gstAmount = test.total - baseAmount;
        
        const baseMatch = isClose(parseFloat(baseAmount.toFixed(2)), test.expectedBase);
        const gstMatch = isClose(parseFloat(gstAmount.toFixed(2)), test.expectedGST);
        
        if (baseMatch && gstMatch) {
            console.log(`✓ Test ${index + 1} PASSED: Total ₹${test.total} @ ${test.rate}% = Base ₹${baseAmount.toFixed(2)}, GST ₹${gstAmount.toFixed(2)}`);
            passed++;
        } else {
            console.log(`✗ Test ${index + 1} FAILED: Total ₹${test.total} @ ${test.rate}%`);
            console.log(`  Expected: Base ₹${test.expectedBase}, GST ₹${test.expectedGST}`);
            console.log(`  Got: Base ₹${baseAmount.toFixed(2)}, GST ₹${gstAmount.toFixed(2)}`);
            failed++;
        }
    });

    console.log(`\nRemove GST Results: ${passed} passed, ${failed} failed\n`);
    return { passed, failed };
}

// Test Indian Number Formatting
function testIndianNumberFormatting() {
    console.log('--- Testing Indian Number Formatting ---');
    let passed = 0;
    let failed = 0;

    const formatTests = [
        { input: 123.45, expected: '123.45' },
        { input: 1234.56, expected: '1,234.56' },
        { input: 12345.67, expected: '12,345.67' },
        { input: 123456.78, expected: '1,23,456.78' },
        { input: 1234567.89, expected: '12,34,567.89' },
        { input: 12345678.90, expected: '1,23,45,678.90' }
    ];

    formatTests.forEach((test, index) => {
        const numStr = test.input.toFixed(2);
        const [integerPart, decimalPart] = numStr.split('.');
        
        let lastThree = integerPart.substring(integerPart.length - 3);
        let otherNumbers = integerPart.substring(0, integerPart.length - 3);
        
        if (otherNumbers !== '') {
            lastThree = ',' + lastThree;
        }
        
        const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
        const result = decimalPart ? formatted + '.' + decimalPart : formatted;
        
        if (result === test.expected) {
            console.log(`✓ Test ${index + 1} PASSED: ${test.input} → ${result}`);
            passed++;
        } else {
            console.log(`✗ Test ${index + 1} FAILED: ${test.input}`);
            console.log(`  Expected: ${test.expected}`);
            console.log(`  Got: ${result}`);
            failed++;
        }
    });

    console.log(`\nFormatting Results: ${passed} passed, ${failed} failed\n`);
    return { passed, failed };
}

// Test Input Validation
function testInputValidation() {
    console.log('--- Testing Input Validation ---');
    let passed = 0;
    let failed = 0;

    const validationTests = [
        { input: '123', valid: true, description: 'Valid integer' },
        { input: '123.45', valid: true, description: 'Valid decimal' },
        { input: '.45', valid: true, description: 'Valid decimal starting with dot' },
        { input: '123.', valid: true, description: 'Valid decimal ending with dot' },
        { input: '', valid: true, description: 'Empty string' },
        { input: 'abc', valid: false, description: 'Letters only' },
        { input: '12a34', valid: false, description: 'Mixed letters and numbers' },
        { input: '12.34.56', valid: false, description: 'Multiple decimal points' },
        { input: '12,345', valid: false, description: 'Contains comma' },
        { input: '-123', valid: false, description: 'Negative number' },
        { input: '12+34', valid: false, description: 'Contains plus sign' }
    ];

    validationTests.forEach((test, index) => {
        const isValid = /^\d*\.?\d*$/.test(test.input);
        const decimalCount = (test.input.match(/\./g) || []).length;
        const finalValid = isValid && decimalCount <= 1;
        
        if (finalValid === test.valid) {
            console.log(`✓ Test ${index + 1} PASSED: "${test.input}" - ${test.description}`);
            passed++;
        } else {
            console.log(`✗ Test ${index + 1} FAILED: "${test.input}" - ${test.description}`);
            console.log(`  Expected: ${test.valid ? 'valid' : 'invalid'}`);
            console.log(`  Got: ${finalValid ? 'valid' : 'invalid'}`);
            failed++;
        }
    });

    console.log(`\nValidation Results: ${passed} passed, ${failed} failed\n`);
    return { passed, failed };
}

// Run all tests
function runAllTests() {
    const results = {
        addGST: testAddGST(),
        removeGST: testRemoveGST(),
        formatting: testIndianNumberFormatting(),
        validation: testInputValidation()
    };

    console.log('=== Test Summary ===');
    const totalPassed = results.addGST.passed + results.removeGST.passed + 
                        results.formatting.passed + results.validation.passed;
    const totalFailed = results.addGST.failed + results.removeGST.failed + 
                        results.formatting.failed + results.validation.failed;
    const totalTests = totalPassed + totalFailed;

    console.log(`Total Tests: ${totalTests}`);
    console.log(`Passed: ${totalPassed} (${((totalPassed/totalTests)*100).toFixed(1)}%)`);
    console.log(`Failed: ${totalFailed} (${((totalFailed/totalTests)*100).toFixed(1)}%)`);
    
    if (totalFailed === 0) {
        console.log('\n🎉 All tests passed! GST Calculator is working correctly.');
    } else {
        console.log(`\n⚠️ ${totalFailed} test(s) failed. Please review the failures above.`);
    }
}

// Execute tests
runAllTests();
