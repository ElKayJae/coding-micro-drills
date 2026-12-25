// Bit-manipulation interview drills.
const BIT_MANIPULATION_DRILLS = [
  {
    id: 'bm-s1-hamming-weight',
    deck: 'bitmanipulation',
    stage: 1,
    type: 'mcq',
    problem: 'Number of 1 Bits',
    pattern: 'Bit Manipulation · Count Set Bits',
    goal: 'Count the set bits in a 32-bit integer.',
    example: 'n = 11 (binary 1011) → 3',
    prompt: 'Why use an unsigned right shift when processing every bit of an Int?',
    options: [
      'It shifts in zeroes at the high end, so the value eventually reaches zero even when its sign bit is set',
      'It preserves the sign bit so negative values stop immediately',
      'It clears every set bit in one operation',
      'It makes each loop iteration process two bits'
    ],
    correctIndex: 0,
    explanation: 'A signed right shift can keep filling high bits with ones for a negative Int. An unsigned right shift (ushr) fills with zeroes, letting the loop inspect all 32 bits and eventually reach zero.'
  },
  {
    id: 'bm-s2-hamming-weight',
    deck: 'bitmanipulation',
    stage: 2,
    type: 'chain',
    problem: 'Number of 1 Bits',
    pattern: 'Bit Manipulation · Test and Shift',
    goal: 'Count every set bit by checking the least significant bit, then shifting it away.',
    example: 'n = 11 (binary 1011) → 3',
    prompt: 'Order the bit-counting steps:',
    steps: [
      'Copy the input into a working value and initialize the count to zero',
      'Repeat while the working value is nonzero',
      'If its least significant bit is set, increase the count',
      'Unsigned-shift the working value right by one bit',
      'Return the count after all bits have been processed'
    ],
    stepCode: [
      'var value = n\nvar count = 0',
      'while (value != 0) {',
      'if ((value and 1) == 1) count++',
      'value = value ushr 1\n}',
      'return count'
    ],
    explanation: 'The least significant bit is checked once per iteration. Unsigned shifting moves the next bit into that position; each iteration removes one bit from consideration, so the runtime is O(32), which is O(1) for a fixed-width Int.'
  },
  {
    id: 'bm-s3-hamming-weight',
    deck: 'bitmanipulation',
    stage: 3,
    type: 'syntax',
    problem: 'Number of 1 Bits',
    pattern: 'Kotlin · Unsigned Right Shift',
    goal: 'Use Kotlin’s unsigned right-shift operator to move the next bit into the least significant position.',
    example: 'value = 1011₂ → after one shift: 0101₂',
    prompt: 'Complete the shift so the loop eventually reaches zero even for a negative Int:',
    codeTemplate: 'value = value ___ 1',
    answers: ['ushr'],
    hint: 'Use the shift that fills the high bits with zeroes.',
    explanation: 'Kotlin’s `ushr` is an unsigned right shift. Unlike a signed shift, it fills high bits with zeroes, so even an Int with its sign bit set eventually becomes zero.'
  },
  {
    id: 'bm-s1-hamming-weight-kernighan',
    deck: 'bitmanipulation',
    stage: 1,
    type: 'mcq',
    problem: 'Number of 1 Bits · Clear-Set-Bits Variant',
    pattern: 'Bit Manipulation · Brian Kernighan’s Algorithm',
    goal: 'Count set bits by clearing one set bit on each iteration.',
    example: 'value = 12 (binary 1100) → value and (value - 1) is 8 (binary 1000)',
    prompt: 'What does applying value AND (value minus one) do?',
    options: [
      'Clears the least significant set bit',
      'Clears the most significant set bit',
      'Shifts every bit one position to the right',
      'Keeps only the least significant bit'
    ],
    correctIndex: 0,
    explanation: 'Subtracting one flips the least significant set bit and the trailing zeroes; ANDing with the original clears that one set bit while leaving higher set bits intact.'
  },
  {
    id: 'bm-s2-hamming-weight-kernighan',
    deck: 'bitmanipulation',
    stage: 2,
    type: 'chain',
    problem: 'Number of 1 Bits · Clear-Set-Bits Variant',
    pattern: 'Bit Manipulation · Brian Kernighan’s Algorithm',
    goal: 'Count set bits by clearing the least significant set bit until none remain.',
    example: 'value = 11 (binary 1011): 1011 → 1010 → 1000 → 0000',
    prompt: 'Order the clear-set-bits counting steps:',
    steps: [
      'Copy the input into a working value and initialize the count to zero',
      'Repeat while the working value is nonzero',
      'Increase the count and clear the working value’s least significant set bit',
      'Return the count after no set bits remain'
    ],
    stepCode: [
      'var value = n\nvar count = 0',
      'while (value != 0) {',
      'count++\nvalue = value and (value - 1)\n}',
      'return count'
    ],
    explanation: 'Each iteration clears exactly one set bit, so the loop runs once per set bit (O(k)), rather than once per bit position.'
  },
  {
    id: 'bm-s3-hamming-weight-kernighan',
    deck: 'bitmanipulation',
    stage: 3,
    type: 'syntax',
    problem: 'Number of 1 Bits · Clear-Set-Bits Variant',
    pattern: 'Kotlin · Clear the Least Significant Set Bit',
    goal: 'Write the update that removes one set bit from the working value.',
    example: 'value = 12 (binary 1100) → next value = 8 (binary 1000)',
    prompt: 'Complete the update that clears one set bit:',
    codeTemplate: 'value = value and ___',
    answers: ['(value - 1)'],
    hint: 'Subtract one before ANDing with the current value.',
    explanation: 'The expression `value and (value - 1)` clears the least significant set bit. Repeating it until value is zero counts only the set bits.'
  }
];
