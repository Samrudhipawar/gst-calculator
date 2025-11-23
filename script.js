// GST Calculator Logic

// Utility Functions
/**
 * Format number with Indian comma separators (lakhs and crores)
 * Example: 1234567.89 -> 12,34,567.89
 * @param {number} num - Number to format
 * @returns {string} - Formatted number string
 */
function formatIndianNumber(num) {
    const numStr = num.toFixed(2);
    const [integerPart, decimalPart] = numStr.split('.');
    
    // Indian numbering system: last 3 digits, then groups of 2
    let lastThree = integerPart.substring(integerPart.length - 3);
    let otherNumbers = integerPart.substring(0, integerPart.length - 3);
    
    if (otherNumbers !== '') {
        lastThree = ',' + lastThree;
    }
    
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
    return decimalPart ? formatted + '.' + decimalPart : formatted;
}

/**
 * Validate input to allow only numbers and decimal point
 * @param {string} value - Input value to validate
 * @returns {boolean} - True if valid
 */
function isValidNumberInput(value) {
    // Allow empty string, numbers, and single decimal point
    return /^\d*\.?\d*$/.test(value);
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    amountInput.classList.add('input-error');
}

/**
 * Clear error message
 */
function clearError() {
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
    amountInput.classList.remove('input-error');
}

// GST Calculation Functions
/**
 * Calculate GST amount and total when adding GST to base amount
 * Formula: GST Amount = Base Amount × (GST Rate / 100)
 *          Total = Base Amount + GST Amount
 * @param {number} baseAmount - The base amount before GST
 * @param {number} gstRate - GST rate percentage (5, 12, 18, 28)
 * @returns {Object} - {gstAmount, total}
 */
function calculateAddGST(baseAmount, gstRate) {
    const gstAmount = (baseAmount * gstRate) / 100;
    const total = baseAmount + gstAmount;
    
    return {
        gstAmount: parseFloat(gstAmount.toFixed(2)),
        total: parseFloat(total.toFixed(2))
    };
}

/**
 * Calculate base amount and GST amount when removing GST from total
 * Formula: Base Amount = Total Amount / (1 + GST Rate / 100)
 *          GST Amount = Total Amount - Base Amount
 * @param {number} totalAmount - The total amount including GST
 * @param {number} gstRate - GST rate percentage (5, 12, 18, 28)
 * @returns {Object} - {baseAmount, gstAmount}
 */
function calculateRemoveGST(totalAmount, gstRate) {
    const baseAmount = totalAmount / (1 + gstRate / 100);
    const gstAmount = totalAmount - baseAmount;
    
    return {
        baseAmount: parseFloat(baseAmount.toFixed(2)),
        gstAmount: parseFloat(gstAmount.toFixed(2))
    };
}

// DOM Elements
const amountInput = document.getElementById('amount');
const gstRateSelect = document.getElementById('gstRate');
const addGstToggle = document.getElementById('addGstToggle');
const removeGstToggle = document.getElementById('removeGstToggle');
const calculateBtn = document.getElementById('calculateBtn');
const baseAmountDisplay = document.getElementById('baseAmount');
const gstAmountDisplay = document.getElementById('gstAmount');
const totalAmountDisplay = document.getElementById('totalAmount');
const resultSection = document.getElementById('result');

let calculationMode = 'add'; // 'add' or 'remove'
let lastValidValue = ''; // Store last valid input value

/**
 * Update UI colors based on calculation mode
 * @param {string} mode - 'add' or 'remove'
 */
function updateUIColors(mode) {
    if (mode === 'add') {
        calculateBtn.style.background = 'linear-gradient(135deg, #138808 0%, #0F6605 100%)';
        resultSection.style.borderColor = '#138808';
    } else {
        calculateBtn.style.background = 'linear-gradient(135deg, #FF9933 0%, #E68A2E 100%)';
        resultSection.style.borderColor = '#FF9933';
    }
}

/**
 * Perform GST calculation and update display
 */
function performCalculation() {
    const inputValue = amountInput.value.trim();
    
    // Clear error if input is empty
    if (inputValue === '') {
        clearError();
        baseAmountDisplay.textContent = '₹0.00';
        gstAmountDisplay.textContent = '₹0.00';
        totalAmountDisplay.textContent = '₹0.00';
        return;
    }
    
    const amount = parseFloat(inputValue);
    const gstRate = parseFloat(gstRateSelect.value);
    
    // Validation
    if (isNaN(amount)) {
        showError('Please enter a valid number');
        return;
    }
    
    if (amount <= 0) {
        showError('Amount must be greater than 0');
        return;
    }
    
    if (amount > 999999999999) {
        showError('Amount is too large');
        return;
    }
    
    // Clear any previous errors
    clearError();
    
    let baseAmount, gstAmount, totalAmount;
    
    if (calculationMode === 'add') {
        // Add GST to base amount
        const result = calculateAddGST(amount, gstRate);
        baseAmount = amount;
        gstAmount = result.gstAmount;
        totalAmount = result.total;
    } else {
        // Remove GST from total amount
        const result = calculateRemoveGST(amount, gstRate);
        baseAmount = result.baseAmount;
        gstAmount = result.gstAmount;
        totalAmount = amount;
    }
    
    // Display results with Indian number formatting
    baseAmountDisplay.textContent = `₹${formatIndianNumber(baseAmount)}`;
    gstAmountDisplay.textContent = `₹${formatIndianNumber(gstAmount)}`;
    totalAmountDisplay.textContent = `₹${formatIndianNumber(totalAmount)}`;
    
    // Add pulse animation
    resultSection.style.animation = 'none';
    setTimeout(() => {
        resultSection.style.animation = 'pulse 0.3s ease';
    }, 10);
}

// Toggle button handlers with mode switching
addGstToggle.addEventListener('click', () => {
    calculationMode = 'add';
    addGstToggle.classList.add('active');
    removeGstToggle.classList.remove('active');
    updateUIColors('add');
    performCalculation(); // Recalculate on mode change
});

removeGstToggle.addEventListener('click', () => {
    calculationMode = 'remove';
    removeGstToggle.classList.add('active');
    addGstToggle.classList.remove('active');
    updateUIColors('remove');
    performCalculation(); // Recalculate on mode change
});

// Input validation - allow only numbers and decimal point
amountInput.addEventListener('input', (e) => {
    const value = e.target.value;
    
    // Validate input format
    if (!isValidNumberInput(value)) {
        // Restore last valid value
        e.target.value = lastValidValue;
        showError('Only numbers and decimal point allowed');
        return;
    }
    
    // Prevent multiple decimal points
    const decimalCount = (value.match(/\./g) || []).length;
    if (decimalCount > 1) {
        e.target.value = lastValidValue;
        showError('Only one decimal point allowed');
        return;
    }
    
    // Update last valid value
    lastValidValue = value;
    
    // Perform calculation
    performCalculation();
});

// Prevent invalid characters on keypress
amountInput.addEventListener('keypress', (e) => {
    const char = e.key;
    const currentValue = e.target.value;
    
    // Allow control keys (backspace, delete, arrow keys, etc.)
    if (e.ctrlKey || e.metaKey || char === 'Enter' || char === 'Tab') {
        return;
    }
    
    // Allow numbers
    if (/\d/.test(char)) {
        return;
    }
    
    // Allow decimal point only if there isn't one already
    if (char === '.' && !currentValue.includes('.')) {
        return;
    }
    
    // Prevent all other characters
    e.preventDefault();
});

// Real-time calculation on GST rate change
gstRateSelect.addEventListener('change', () => {
    performCalculation();
});

// Calculate button handler
calculateBtn.addEventListener('click', () => {
    const inputValue = amountInput.value.trim();
    
    if (inputValue === '') {
        showError('Please enter an amount');
        amountInput.focus();
        return;
    }
    
    const amount = parseFloat(inputValue);
    
    if (isNaN(amount) || amount <= 0) {
        showError('Please enter a valid amount greater than 0');
        amountInput.focus();
        return;
    }
    
    performCalculation();
});

// Paste event validation
amountInput.addEventListener('paste', (e) => {
    e.preventDefault();
    const pastedText = (e.clipboardData || window.clipboardData).getData('text');
    
    // Remove any non-numeric characters except decimal point
    const cleanedText = pastedText.replace(/[^\d.]/g, '');
    
    // Check if valid number format
    if (isValidNumberInput(cleanedText)) {
        amountInput.value = cleanedText;
        lastValidValue = cleanedText;
        performCalculation();
    } else {
        showError('Invalid number format in pasted text');
    }
});

// Initialize UI colors on page load
updateUIColors(calculationMode);
