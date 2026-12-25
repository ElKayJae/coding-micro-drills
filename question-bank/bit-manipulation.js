// Bit manipulation interview drills
const BIT_MANIPULATION_DRILLS = [
  {
    id: 'bm-s1-naive-approach',
    deck: 'bit-manipulation',
    stage: 1,
    type: 'mcq',
    problem: 'Hamming Weight (Naive)',
    pattern: 'Iterative Bit Check · Arithmetic Operations',
    goal: 'Count set bits (number of 1s) in an integer using only arithmetic operations and iteration.',
    example: 'n = 9 (binary: 0...001001) → count = 2',
    prompt: 'Which of the following is INCORRECT about the naive approach that uses repeated division?',
    options: [
      { title: 'It uses arithmetic instead of bitwise operations for bit extraction.', type: 'option' },
      { title: 'It is technically correct but not optimal for interview settings due to heavier runtime.', type: 'option' },
      { title: 'It performs O(log n) iterations with efficient runtime work - each division by 2 processes one bit.', type: 'option' },
      { title: 'num % 2 == 1 checks odd/even using modulo rather than a LSB (least significant bit) test.', type: 'option' }
    ],
    correctIndex: 2,
    explanation: 'While num % 2 == 1 does work for bit extraction, repeated division by 2 is slower than bitwise AND and right shift for interview settings. It performs O(log n) iterations with heavier arithmetic runtime compared to O(1) per iteration in pure bit operations.'
  },

  {
    id: 'bm-s2-bitwise-approach',
    deck: 'bit-manipulation',
    stage: 2,
    type: 'chain',
    problem: 'Hamming Weight (Optimized Bitwise)',
    pattern: 'LSB Test · ushr 1 · Faster O(log n)',
    goal: 'Count set bits using bitwise AND with unsigned right shift instead of arithmetic division.',
    example: 'n = 9 (binary: 0...001001) → count = 2',
    prompt: 'Chain the optimized bit-counting steps in exact execution order:',
    steps: [
      { title: 'Test if the least significant bit is set (using and), then increment count.', type: 'step' },
      { title: 'Right-shift the number by one position (unsigned shift).', type: 'step' },
      { title: 'Repeat until the shifted value becomes zero.', type: 'step' }
    ],
    stepCode: [
      'while (n != 0) {\n    if (n and 1) count++\n    n = n ushr 1\n}\nreturn count',
      'var num = n\nvar count = 0\nwhile (num != 0) {\n    if (num % 2 == 1) count++\n    num = num / 2\n}'
    ],
    explanation: 'The bitwise approach `n and 1` tests the least significant bit in O(1). Unsigned right shift (`ushr`) moves the next bit into LSB position. This is faster than repeated division by 2 for positive integers.'
  },

  {
    id: 'bm-s3-kernighans-trick',
    deck: 'bit-manipulation',
    stage: 3,
    type: 'syntax',
    problem: 'Hamming Weight (Brian Kernighan\'s Algorithm)',
    pattern: 'n and n-1 clears one set bit · O(k) where k = number of set bits',
    goal: 'Count set bits using Brian Kernighan\'s algorithm: each iteration clears exactly one 1-bit.',
    example: "n = 9 → bin(9) = 1001, n and (n-1) = 9 & 8 = 1001 & 1000 = 1000",
    prompt: 'Type the complete Kotlin function implementing Brian Kernighan\'s O(k) bit-counting algorithm:',
    codeTemplate: '(function hammingWeight(n: Int): Int {\n    var count = 0\n    while (___) {\n        ___\n        n = ___\n    }\n    return count\n})\n',
    answers: [
      'while (n != 0)',
      'count++ // increment for each cleared bit',
      'n and (n - 1)'
    ],
    hint: 'The pattern `n = n and (n-1)` clears exactly one set bit per iteration, so the loop runs O(k) times where k is the number of 1-bits in n.',
    explanation: "Brian Kernighan's insight: n and (n-1) flips exactly one bit - the rightmost 1. For example: 9 & 8 = 1001 & 1000 = 1000. Each call clears a 1-bit, so iterating until 0 takes O(k) steps instead of O(log n)."
  },

  {
    id: 'bm-s4-modern-kotlin',
    deck: 'bit-manipulation',
    stage: 2,
    type: 'syntax',
    problem: 'Bitwise Operations in Kotlin',
    pattern: 'Kotlin Integer bit operations: and, ushr',
    goal: 'Write correct expressions for bitwise AND and unsigned right shift in Kotlin.',
    example: 'Integer.MAX_VALUE = 2147483647 (0x7FFFFFFF)',
    prompt: 'Type the expression to get the rightmost bit set in binary form:',
    codeTemplate: '(function bitCount(n: Int): Int {\n    var count = 0\n        while (n != 0) {',
    answers: [
      'if ((n and 1) == 1)',
      'count++\n        n = n ushr 1\n}\nreturn count\n)'
    ],
    hint: 'In Kotlin, `and` is bitwise AND and `ushr 1` is unsigned right shift by 1 position.',
    explanation: 'Use `n and 1` to test the LSB (equivalent to checking if odd). Use `n ushr 1` for unsigned right shift to process bits from LSB to MSB efficiently.'
  },
])
    