// tests.js

// Use Chai's expect for assertions
const expect = chai.expect;

describe('integerToRoman - valid conversions', function() {
  it('should convert 1 to "I"', function() {
    expect(integerToRoman(1)).to.equal('I');
  });

  it('should convert 3 to "III"', function() {
    expect(integerToRoman(3)).to.equal('III');
  });

  it('should convert 4 to "IV"', function() {
    expect(integerToRoman(4)).to.equal('IV');
  });

  it('should convert 9 to "IX"', function() {
    expect(integerToRoman(9)).to.equal('IX');
  });

  it('should convert 10 to "X"', function() {
    expect(integerToRoman(10)).to.equal('X');
  });

  it('should convert 40 to "XL"', function() {
    expect(integerToRoman(40)).to.equal('XL');
  });

  it('should convert 58 to "LVIII"', function() {
    expect(integerToRoman(58)).to.equal('LVIII');
  });

  it('should convert 90 to "XC"', function() {
    expect(integerToRoman(90)).to.equal('XC');
  });

  it('should convert 400 to "CD"', function() {
    expect(integerToRoman(400)).to.equal('CD');
  });

  it('should convert 944 to "CMXLIV"', function() {
    expect(integerToRoman(944)).to.equal('CMXLIV');
  });

  it('should convert 1994 to "MCMXCIV"', function() {
    expect(integerToRoman(1994)).to.equal('MCMXCIV');
  });

  it('should convert 2026 to "MMXXVI"', function() {
    expect(integerToRoman(2026)).to.equal('MMXXVI');
  });

  it('should convert 3999 to "MMMCMXCIX"', function() {
    expect(integerToRoman(3999)).to.equal('MMMCMXCIX');
  });

  it('should convert 5 to "V"', function() {
    expect(integerToRoman(5)).to.equal('V');
  });

  it('should convert 8 to "VIII"', function() {
    expect(integerToRoman(8)).to.equal('VIII');
  });

  it('should convert 14 to "XIV"', function() {
    expect(integerToRoman(14)).to.equal('XIV');
  });

  it('should convert 19 to "XIX"', function() {
    expect(integerToRoman(19)).to.equal('XIX');
  });

  it('should convert 44 to "XLIV"', function() {
    expect(integerToRoman(44)).to.equal('XLIV');
  });

  it('should convert 49 to "XLIX"', function() {
    expect(integerToRoman(49)).to.equal('XLIX');
  });

  it('should convert 99 to "XCIX"', function() {
    expect(integerToRoman(99)).to.equal('XCIX');
  });

  it('should convert 399 to "CCCXCIX"', function() {
    expect(integerToRoman(399)).to.equal('CCCXCIX');
  });

  it('should convert 500 to "D"', function() {
    expect(integerToRoman(500)).to.equal('D');
  });

  it('should convert 846 to "DCCCXLVI"', function() {
    expect(integerToRoman(846)).to.equal('DCCCXLVI');
  });

  it('should convert 1000 to "M"', function() {
    expect(integerToRoman(1000)).to.equal('M');
  });

  it('should convert 1666 to "MDCLXVI"', function() {
    expect(integerToRoman(1666)).to.equal('MDCLXVI');
  });

  it('should convert 2421 to "MMCDXXI"', function() {
    expect(integerToRoman(2421)).to.equal('MMCDXXI');
  });

  it('should convert 3888 to "MMMDCCCLXXXVIII"', function() {
    expect(integerToRoman(3888)).to.equal('MMMDCCCLXXXVIII');
  });
});

describe('integerToRoman - invalid inputs', function() {
  it('should throw an error for 0', function() {
    expect(() => integerToRoman(0)).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for negative numbers', function() {
    expect(() => integerToRoman(-1)).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for numbers greater than 3999', function() {
    expect(() => integerToRoman(4000)).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for decimals', function() {
    expect(() => integerToRoman(3.5)).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for Roman numeral strings', function() {
    expect(() => integerToRoman('X')).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for null input', function() {
    expect(() => integerToRoman(null)).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for empty string input', function() {
    expect(() => integerToRoman('')).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for numeric string input', function() {
    expect(() => integerToRoman('12')).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for NaN', function() {
    expect(() => integerToRoman(NaN)).to.throw('The number must be between 1 and 3999.');
  });
});

describe('romanToInteger - valid conversions', function() {
  it('should convert "I" to 1', function() {
    expect(romanToInteger('I')).to.equal(1);
  });

  it('should convert "III" to 3', function() {
    expect(romanToInteger('III')).to.equal(3);
  });

  it('should convert "IV" to 4', function() {
    expect(romanToInteger('IV')).to.equal(4);
  });

  it('should convert "IX" to 9', function() {
    expect(romanToInteger('IX')).to.equal(9);
  });

  it('should convert "XL" to 40', function() {
    expect(romanToInteger('XL')).to.equal(40);
  });

  it('should convert "LVIII" to 58', function() {
    expect(romanToInteger('LVIII')).to.equal(58);
  });

  it('should convert "XC" to 90', function() {
    expect(romanToInteger('XC')).to.equal(90);
  });

  it('should convert "CD" to 400', function() {
    expect(romanToInteger('CD')).to.equal(400);
  });

  it('should convert "CMXLIV" to 944', function() {
    expect(romanToInteger('CMXLIV')).to.equal(944);
  });

  it('should convert "MCMXCIV" to 1994', function() {
    expect(romanToInteger('MCMXCIV')).to.equal(1994);
  });

  it('should convert "MMXXVI" to 2026', function() {
    expect(romanToInteger('MMXXVI')).to.equal(2026);
  });

  it('should convert "MMMCMXCIX" to 3999', function() {
    expect(romanToInteger('MMMCMXCIX')).to.equal(3999);
  });

  it('should convert "V" to 5', function() {
    expect(romanToInteger('V')).to.equal(5);
  });

  it('should convert "VIII" to 8', function() {
    expect(romanToInteger('VIII')).to.equal(8);
  });

  it('should convert "XIV" to 14', function() {
    expect(romanToInteger('XIV')).to.equal(14);
  });

  it('should convert "XIX" to 19', function() {
    expect(romanToInteger('XIX')).to.equal(19);
  });

  it('should convert "XLIV" to 44', function() {
    expect(romanToInteger('XLIV')).to.equal(44);
  });

  it('should convert "XLIX" to 49', function() {
    expect(romanToInteger('XLIX')).to.equal(49);
  });

  it('should convert "XCIX" to 99', function() {
    expect(romanToInteger('XCIX')).to.equal(99);
  });

  it('should convert "CCCXCIX" to 399', function() {
    expect(romanToInteger('CCCXCIX')).to.equal(399);
  });

  it('should convert "D" to 500', function() {
    expect(romanToInteger('D')).to.equal(500);
  });

  it('should convert "DCCCXLVI" to 846', function() {
    expect(romanToInteger('DCCCXLVI')).to.equal(846);
  });

  it('should convert "M" to 1000', function() {
    expect(romanToInteger('M')).to.equal(1000);
  });

  it('should convert "MDCLXVI" to 1666', function() {
    expect(romanToInteger('MDCLXVI')).to.equal(1666);
  });

  it('should convert "MMCDXXI" to 2421', function() {
    expect(romanToInteger('MMCDXXI')).to.equal(2421);
  });

  it('should convert "MMMDCCCLXXXVIII" to 3888', function() {
    expect(romanToInteger('MMMDCCCLXXXVIII')).to.equal(3888);
  });
});

describe('romanToInteger - invalid inputs', function() {
  it('should throw an error for empty input', function() {
    expect(() => romanToInteger('')).to.throw('Input must be a valid Roman numeral.');
  });

  it('should throw an error for invalid repetition "IIII"', function() {
    expect(() => romanToInteger('IIII')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid repetition "VV"', function() {
    expect(() => romanToInteger('VV')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid subtractive notation "IC"', function() {
    expect(() => romanToInteger('IC')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid subtractive notation "XM"', function() {
    expect(() => romanToInteger('XM')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid characters "ABC"', function() {
    expect(() => romanToInteger('ABC')).to.throw('The Roman numeral contains invalid characters.');
  });

  it('should throw an error for out-of-range Roman numeral "MMMM"', function() {
    expect(() => romanToInteger('MMMM')).to.throw('The number must be between 1 and 3999.');
  });

  it('should throw an error for lowercase Roman numeral "iv"', function() {
    expect(() => romanToInteger('iv')).to.throw('The Roman numeral contains invalid characters.');
  });

  it('should throw an error for invalid subtractive notation "IL"', function() {
    expect(() => romanToInteger('IL')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid order "VX"', function() {
    expect(() => romanToInteger('VX')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid subtractive notation "IIV"', function() {
    expect(() => romanToInteger('IIV')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for invalid structure "MCMC"', function() {
    expect(() => romanToInteger('MCMC')).to.throw('The Roman numeral is not in canonical form.');
  });

  it('should throw an error for spaces inside the Roman numeral', function() {
    expect(() => romanToInteger('X X')).to.throw('The Roman numeral contains invalid characters.');
  });

  it('should throw an error for non-string input', function() {
    expect(() => romanToInteger(123)).to.throw('Input must be a valid Roman numeral.');
  });
});