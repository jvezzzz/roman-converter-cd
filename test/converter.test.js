const test = require('node:test');
const assert = require('node:assert/strict');
const { integerToRoman, romanToInteger } = require('../script');

const validCases = [
  [1, 'I'],
  [3, 'III'],
  [4, 'IV'],
  [9, 'IX'],
  [10, 'X'],
  [40, 'XL'],
  [58, 'LVIII'],
  [90, 'XC'],
  [400, 'CD'],
  [944, 'CMXLIV'],
  [1994, 'MCMXCIV'],
  [2026, 'MMXXVI'],
  [3999, 'MMMCMXCIX'],
  [3888, 'MMMDCCCLXXXVIII']
];

test('integerToRoman converts valid integers to Roman numerals', () => {
  for (const [integer, roman] of validCases) {
    assert.equal(integerToRoman(integer), roman);
  }
});

test('romanToInteger converts valid Roman numerals to integers', () => {
  for (const [integer, roman] of validCases) {
    assert.equal(romanToInteger(roman), integer);
  }
});

test('integerToRoman rejects invalid inputs', () => {
  const invalidInputs = [0, -1, 4000, 3.5, 'X', null, '', '12', NaN];

  for (const input of invalidInputs) {
    assert.throws(
      () => integerToRoman(input),
      /The number must be between 1 and 3999\./
    );
  }
});

test('romanToInteger rejects invalid inputs', () => {
  const invalidInputs = [
    ['', /Input must be a valid Roman numeral\./],
    ['IIII', /The Roman numeral is not in canonical form\./],
    ['VV', /The Roman numeral is not in canonical form\./],
    ['IC', /The Roman numeral is not in canonical form\./],
    ['XM', /The Roman numeral is not in canonical form\./],
    ['ABC', /The Roman numeral contains invalid characters\./],
    ['MMMM', /The number must be between 1 and 3999\./],
    ['iv', /The Roman numeral contains invalid characters\./],
    ['IL', /The Roman numeral is not in canonical form\./],
    ['VX', /The Roman numeral is not in canonical form\./],
    ['IIV', /The Roman numeral is not in canonical form\./],
    ['MCMC', /The Roman numeral is not in canonical form\./],
    ['X X', /The Roman numeral contains invalid characters\./],
    [123, /Input must be a valid Roman numeral\./]
  ];

  for (const [input, expectedError] of invalidInputs) {
    assert.throws(
      () => romanToInteger(input),
      expectedError
    );
  }
});