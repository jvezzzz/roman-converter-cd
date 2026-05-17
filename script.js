/**
 * Sends a custom event to Google Analytics when GA is available.
 *
 * @param {string} eventName - Name of the event to track.
 * @param {object} parameters - Additional event parameters.
 */
function trackEvent(eventName, parameters = {}) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, parameters);
  }
}

/**
 * Converts an integer between 1 and 3999 to its Roman numeral equivalent.
 *
 * @param {number} num - The integer to convert.
 * @returns {string} The Roman numeral representation.
 * @throws {Error} Throws an error if the input is not an integer between 1 and 3999.
 */
function integerToRoman(num) {
  // Validate that the input is a number, an integer, and within the allowed range.
  if (typeof num !== 'number' || !Number.isInteger(num) || Number.isNaN(num) || num <= 0 || num >= 4000) {
    throw new Error('The number must be between 1 and 3999.');
  }

  const romanNumerals = [
    { value: 1000, numeral: 'M' },
    { value: 900, numeral: 'CM' },
    { value: 500, numeral: 'D' },
    { value: 400, numeral: 'CD' },
    { value: 100, numeral: 'C' },
    { value: 90, numeral: 'XC' },
    { value: 50, numeral: 'L' },
    { value: 40, numeral: 'XL' },
    { value: 10, numeral: 'X' },
    { value: 9, numeral: 'IX' },
    { value: 5, numeral: 'V' },
    { value: 4, numeral: 'IV' },
    { value: 1, numeral: 'I' }
  ];

  let result = '';

  for (const { value, numeral } of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }

  return result;
}

/**
 * Converts a valid Roman numeral string to its integer equivalent.
 *
 * @param {string} roman - The Roman numeral string to convert.
 * @returns {number} The integer value of the Roman numeral.
 * @throws {Error} Throws an error if the input is not a valid or canonical Roman numeral.
 */
function romanToInteger(roman) {
  // Validate that the input is a non-empty string.
  if (typeof roman !== 'string' || roman.trim() === '') {
    throw new Error('Input must be a valid Roman numeral.');
  }

  // Do not normalize lowercase input. The accepted format is uppercase Roman numerals only.
  if (roman !== roman.trim()) {
    throw new Error('The Roman numeral contains invalid characters.');
  }

  // Check that the string contains only valid uppercase Roman numeral characters.
  if (!/^[IVXLCDM]+$/.test(roman)) {
    throw new Error('The Roman numeral contains invalid characters.');
  }

  const romanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
  };

  let total = 0;
  let previousValue = 0;

  // Iterate from right to left to handle subtractive notation.
  for (let i = roman.length - 1; i >= 0; i--) {
    const currentValue = romanMap[roman[i]];

    if (currentValue < previousValue) {
      total -= currentValue;
    } else {
      total += currentValue;
    }

    previousValue = currentValue;
  }

  // Validate canonical representation by converting the result back to Roman.
  const reconversion = integerToRoman(total);

  if (reconversion !== roman) {
    throw new Error('The Roman numeral is not in canonical form.');
  }

  return total;
}

/**
 * Handles the conversion process when the user clicks the convert button.
 */
function handleConversion() {
  const mode = document.getElementById('conversionMode').value;
  const input = document.getElementById('inputValue').value.trim();
  const resultDiv = document.getElementById('result');
  const errorDiv = document.getElementById('error');

  resultDiv.textContent = '';
  errorDiv.textContent = '';

  trackEvent('convert_click', {
    conversion_mode: mode
  });

  try {
    if (mode === 'intToRoman') {
      const num = Number(input);

      if (!Number.isInteger(num)) {
        throw new Error('Please enter a valid integer number.');
      }

      const roman = integerToRoman(num);
      resultDiv.textContent = `Roman Numeral: ${roman}`;

      trackEvent('conversion_success', {
        conversion_mode: mode,
        input_type: 'integer',
        output_type: 'roman'
      });
    } else if (mode === 'romanToInt') {
      const num = romanToInteger(input);
      resultDiv.textContent = `Integer: ${num}`;

      trackEvent('conversion_success', {
        conversion_mode: mode,
        input_type: 'roman',
        output_type: 'integer'
      });
    }
  } catch (error) {
    errorDiv.textContent = error.message;

    trackEvent('conversion_error', {
      conversion_mode: mode,
      error_message: error.message
    });
  }
}

// Attach the event listener only when the page is running in a browser.
// This prevents errors when Node.js runs automated tests in GitHub Actions.
if (typeof document !== 'undefined') {
  const convertButton = document.getElementById('convertButton');

  if (convertButton) {
    convertButton.addEventListener('click', handleConversion);
  }
}

// Export functions for automated tests in Node.js.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    integerToRoman,
    romanToInteger
  };
}