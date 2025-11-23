# 🇮🇳 Indian GST Calculator

A modern, professional web-based GST (Goods and Services Tax) calculator designed specifically for Indian businesses and individuals. Calculate GST amounts instantly with an intuitive interface featuring Indian color themes and number formatting.

##  Features

### Core Functionality
- **Add GST Mode**: Calculate GST amount and total from base amount
- **Remove GST Mode**: Extract base amount and GST from total amount
- **Standard GST Rates**: Quick selection of 5%, 12%, 18%, and 28%
- **Real-time Calculations**: Instant results as you type
- **Indian Number Formatting**: Displays amounts with lakhs and crores separators (e.g., ₹12,34,567.89)

### User Experience
- **Toggle Modes**: Easy switching between Add/Remove GST with visual feedback
- **Dynamic UI Colors**: Interface adapts based on selected mode
  - Green theme for Add GST mode
  - Saffron/Orange theme for Remove GST mode
- **Input Validation**: Prevents invalid entries with helpful error messages
- **Mobile Responsive**: Works seamlessly on all devices
- **Smooth Animations**: Professional transitions and visual feedback

### Design
- **Indian Color Theme**: Saffron, white, and green inspired by the Indian flag
- **Professional Typography**: Clean, readable fonts with proper spacing
- **Centered Card Layout**: Modern card design with shadows and gradients
- **Accessibility**: Keyboard navigation support (Enter key to calculate)

##  How to Use

1. **Open the Calculator**
   - Open `index.html` in any modern web browser
   - No installation or server required

2. **Select Mode**
   - Click **"Add GST"** to add GST to a base amount
   - Click **"Remove GST"** to extract GST from a total amount

3. **Enter Amount**
   - Type the amount in the input field
   - Only numbers and decimal points are allowed
   - Results update in real-time as you type

4. **Select GST Rate**
   - Choose from 5%, 12%, 18%, or 28%
   - Default rate is 18%

5. **View Results**
   - Base Amount, GST Amount, and Total Amount are displayed instantly
   - All amounts formatted with Indian comma separators

### Example Calculations

**Add GST:**
- Base Amount: ₹10,000
- GST Rate: 18%
- GST Amount: ₹1,800
- Total Amount: ₹11,800

**Remove GST:**
- Total Amount: ₹11,800
- GST Rate: 18%
- Base Amount: ₹10,000
- GST Amount: ₹1,800

##  Technology Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and flexbox
- **Vanilla JavaScript**: Pure JavaScript with no dependencies
- **Responsive Design**: Mobile-first approach with media queries

### Key Technical Features
- Custom Indian number formatting algorithm
- Real-time input validation with regex
- Event-driven architecture
- Smooth CSS animations and transitions
- Cross-browser compatible

## 📁 Project Structure

```
gst-calculator/
├── index.html              # Main HTML file
├── styles.css              # Styling and responsive design
├── script.js               # Calculator logic and functions
├── test-calculator.js      # Node.js test suite
├── test-results.html       # Browser-based test runner
├── README.md               # Project documentation
└── .kiro/
    └── steering/
        └── project-standards.md  # Development standards
```

## 🧪 Testing

The project includes comprehensive test coverage:

### Run Tests in Browser
Open `test-results.html` in your browser to see:
- 30 automated tests
- Visual pass/fail indicators
- Detailed test results

### Run Tests with Node.js
```bash
node test-calculator.js
```

**Test Coverage:**
- ✓ Add GST calculations (7 tests)
- ✓ Remove GST calculations (6 tests)
- ✓ Indian number formatting (6 tests)
- ✓ Input validation (11 tests)

All tests passing: 30/30 (100%)

## 🎯 Use Cases

- **Retailers**: Calculate selling price with GST
- **Businesses**: Extract GST from invoice amounts
- **Accountants**: Quick GST computations
- **Students**: Learn GST calculations
- **Anyone**: Simple GST reference tool

## 🤖 Built with Kiro AI

This project was developed with assistance from **Kiro AI**, an intelligent coding assistant that helped with:
- Project structure and setup
- Clean, maintainable code implementation
- Indian-themed UI/UX design
- Comprehensive input validation
- Real-time calculation features
- Test suite development
- Documentation and best practices

Kiro AI accelerated development while ensuring code quality, proper validation, and professional design standards.

## 📝 License

MIT License - Feel free to use this calculator for personal or commercial projects.

## 🙏 Acknowledgments

- Developed with Kiro AI assistance
- Inspired by Indian GST system
- Designed for Indian businesses and individuals

---

**Made with ❤️ for the Indian business community**
