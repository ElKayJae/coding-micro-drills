// Stack and binary-search interview drills.
const STACK_BINARY_DRILLS = [
  {
    id: 'sb-s1-valid-parentheses',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Valid Parentheses',
    pattern: 'Stack · Match Closers with the Most Recent Opener',
    goal: 'Determine whether every opening bracket is closed by the correct type in the correct order.',
    example: 's = "([])" → true; s = "([)]" → false',
    prompt: 'What should the algorithm do when it reads a closing bracket?',
    options: [
      'Check that the stack is non-empty and its top is the matching opener, then pop',
      'Push the closer and check only the final stack size',
      'Search the whole stack for any opener of the same type',
      'Ignore the order as long as every bracket count balances'
    ],
    correctIndex: 0,
    explanation: 'A closer must match the most recently unmatched opener. Checking and popping the stack top enforces both type and nesting order.'
  },
  {
    id: 'sb-s2-valid-parentheses',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Valid Parentheses',
    pattern: 'Stack · Last-In, First-Out Matching',
    goal: 'Use a stack to validate bracket type and nesting order.',
    example: 's = "{[]}" → true',
    prompt: 'Order the algorithm steps:',
    steps: [
      'Create an empty stack and a map from each closer to its opener',
      'Scan each character in the string',
      'Push an opening bracket onto the stack',
      'For a closer, reject if the stack is empty or its top is not the expected opener; otherwise pop',
      'Accept only if the stack is empty after the scan'
    ],
    stepCode: [
      'val stack = ArrayDeque<Char>()\nval matching = mapOf(\')\' to \'(\', \']\' to \'[\', \'}\' to \'{\')',
      'for (char in s) {',
      'if (char == \'(\' || char == \'[\' || char == \'{\') stack.addLast(char)',
      'else {\n    if (stack.isEmpty() || stack.last() != matching[char]) return false\n    stack.removeLast()\n}',
      '}\nreturn stack.isEmpty()'
    ],
    explanation: 'Every closer must consume the latest unmatched opener. Any mismatch fails immediately; leftover openers fail at the end.'
  },
  {
    id: 'sb-s3-valid-parentheses',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Valid Parentheses',
    pattern: 'Kotlin ArrayDeque · Stack Top',
    goal: 'Read the most recently pushed opener without removing it.',
    example: 'stack = [\'(\', \'[\'] → last opener is \'[\'',
    prompt: 'Fill in the Kotlin expression that reads the stack top:',
    codeTemplate: 'if (stack.isEmpty() || stack.___ != matching[char]) return false',
    answers: ['last()'],
    hint: 'ArrayDeque exposes the last element, which is the top when adding/removing at the end.',
    explanation: 'Use `last()` to inspect the top, then remove it only after confirming the bracket matches.'
  },
  {
    id: 'sb-s1-min-stack',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Min Stack',
    pattern: 'Stack Design · Track the Minimum',
    goal: 'Support push, pop, top, and retrieving the minimum in constant time by storing each value with the minimum at that stack depth.',
    example: 'push(3), push(1), getMin() → 1; pop(), getMin() → 3',
    prompt: 'What information should each stack entry preserve so getMin stays O(1)?',
    options: [
      'The pushed value and the minimum value at that depth',
      'Only the current minimum, overwriting it after every push',
      'A sorted copy of every value',
      'The total sum and stack size'
    ],
    correctIndex: 0,
    explanation: 'Each entry is an `Entry(value, min)` pair. Its `min` field is the minimum of all values up to that depth, so popping restores the previous minimum without scanning.'
  },
  {
    id: 'sb-s2-min-stack',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Min Stack',
    pattern: 'Stack Design · Historical Minimum per Entry',
    goal: 'Implement only `push(value)` using entries that store both the value and the minimum at that depth.',
    example: 'Current top is Entry(value = 2, min = 2); pushing 5 creates Entry(value = 5, min = 2)',
    prompt: 'Chain the steps for `push(value)`:',
    steps: [
      'Define an entry class that stores a value and its saved minimum, initialize the stack, then begin the push operation',
      'Read the top entry’s saved minimum, or use value if the stack is empty',
      'Compute the new entry minimum as the smaller of value and the previous minimum',
      'Add an entry with the value and new minimum, then finish the push operation'
    ],
    stepCode: [
      'data class Entry(val value: Int, val min: Int)\nval stack = ArrayDeque<Entry>()\nfun push(value: Int) {',
      'val previousMin = if (stack.isEmpty()) value else stack.last().min',
      'val newMin = minOf(previousMin, value)',
      'stack.addLast(Entry(value, newMin))\n}'
    ],
    explanation: '`stack.last()` is an `Entry`, not an `Int`; `.min` reads the minimum saved with that entry. `top()` and `getMin()` are separate operations that read `.value` and `.min` from the last entry.'
  },
  {
    id: 'sb-s3-min-stack',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Min Stack',
    pattern: 'Running Minimum Snapshot',
    goal: 'Calculate the minimum for a new stack entry, including the empty-stack case.',
    example: 'currentMin = 2, value = 5 → minValue = 2',
    prompt: 'Fill in the expression for the new entry’s minimum:',
    codeTemplate: 'data class Entry(val value: Int, val min: Int)\nval stack = ArrayDeque<Entry>()\nstack.addLast(Entry(2, 2))\nval value = 5\nval minValue = if (stack.isEmpty()) value else ___',
    answers: ['minOf(value, stack.last().min)', 'minOf(stack.last().min, value)'],
    hint: 'The new minimum is the smaller of the pushed value and the previous entry’s minimum.',
    explanation: '`stack.last()` returns the latest `Entry`, whose `.min` field is an `Int`. Since `minOf` is symmetric, `minOf(value, stack.last().min)` and `minOf(stack.last().min, value)` are equivalent; `minOf(stack.last(), value)` would not type-check with this `Entry` design.'
  },
  {
    id: 'sb-s1-rpn',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Evaluate Reverse Polish Notation',
    pattern: 'Stack · Evaluate Postfix Expressions',
    goal: 'Evaluate a valid postfix expression containing integers and the operators +, -, *, and /.',
    example: 'tokens = [\"2\", \"1\", \"+\", \"3\", \"*\"] → 9',
    prompt: 'When an operator is read, in what order should the two popped operands be used for subtraction and division?',
    options: [
      'Pop right first, then left; compute left operator right',
      'Pop left first, then right; compute left operator right',
      'The order does not matter because all operators are commutative',
      'Push the operator and evaluate only after scanning every token'
    ],
    correctIndex: 0,
    explanation: 'The first pop is the right operand and the second is the left. This order matters for subtraction and division.'
  },
  {
    id: 'sb-s2-rpn',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Evaluate Reverse Polish Notation',
    pattern: 'Stack · Operand Order',
    goal: 'Evaluate each postfix token using a value stack.',
    example: '[\"4\", \"13\", \"5\", \"/\", \"+\"] → 6',
    prompt: 'Order the processing steps for each token:',
    steps: [
      'Create an empty integer stack',
      'For each token in tokens, begin processing that token',
      'If the token is an integer, parse and push it',
      'If it is an operator, pop right then left',
      'Compute left operator right using integer division truncated toward zero',
      'Push the result and return the final stack value'
    ],
    stepCode: [
      'val operators = setOf(\"+\", \"-\", \"*\", \"/\")\nval stack = ArrayDeque<Int>()',
      'for (token in tokens) {',
      'if (token !in operators) stack.addLast(token.toInt())',
      'else {\n    val right = stack.removeLast()\n    val left = stack.removeLast()',
      'val result = when (token) {\n    \"+\" -> left + right\n    \"-\" -> left - right\n    \"*\" -> left * right\n    else -> left / right\n}',
      'stack.addLast(result)\n}\n}\nreturn stack.last()'
    ],
    explanation: 'Pop right before left so non-commutative operations are correct. Kotlin integer division truncates toward zero.'
  },
  {
    id: 'sb-s3-rpn',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Evaluate Reverse Polish Notation',
    pattern: 'Kotlin Integer Division',
    goal: 'Preserve left/right operand order for integer division.',
    example: 'left = -7, right = 3 → -2',
    prompt: 'Fill in the Kotlin expression for the division branch:',
    codeTemplate: '\"/\" -> ___',
    answers: ['left / right'],
    hint: 'Use the two local operands after popping right, then left.',
    explanation: 'Dividing `right / left` reverses the operation. Kotlin integer division truncates toward zero.'
  },
  {
    id: 'sb-s1-daily-temperatures',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Daily Temperatures',
    pattern: 'Monotonic Stack · Next Greater Element',
    goal: 'For each day, return how many days until a warmer temperature, or zero if none exists.',
    example: 'temps = [73, 74, 75, 71, 69, 72, 76, 73] → [1, 1, 4, 2, 1, 1, 0, 0]',
    prompt: 'What should the stack contain while scanning temperatures from left to right?',
    options: [
      'Indices of unresolved days, with temperatures in decreasing order',
      'Temperatures in increasing order, with no indices',
      'Only the index of the coldest day seen so far',
      'The final wait answer for every day'
    ],
    correctIndex: 0,
    explanation: 'Indices let you compute day distances. Scanning left to right, the stack is non-increasing by temperature from bottom to top; a warmer current day can resolve multiple colder indices from the top.',
    variants: [
      {
        variantKey: 'right-to-left',
        prompt: 'When scanning right to left, what should the stack keep after removing future days that cannot be the next warmer day?',
        options: [
          'Indices of candidate future days, with temperatures strictly decreasing from bottom to top',
          'Temperatures alone, in increasing order',
          'Indices of earlier days that are waiting for a warmer temperature',
          'Only the nearest day, regardless of its temperature'
        ],
        correctIndex: 0,
        explanation: 'Keep future-day indices so the top gives both its temperature and distance. Remove candidates that are not strictly warmer than the current day.'
      }
    ]
  },
  {
    id: 'sb-s2-daily-temperatures',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Daily Temperatures',
    pattern: 'Monotonic Stack · Resolve on a Warmer Day',
    goal: 'Fill the wait distance for each day at the first warmer temperature.',
    example: 'temps = [70, 72] → [1, 0]',
    prompt: 'Chain the scan steps:',
    steps: [
      'Create a zero-filled answer array and an empty index stack',
      'For each current index, compare its temperature with the stack top',
      'While current is warmer, pop the old index and store the index difference',
      'Push the current index as unresolved',
      'Return the answer; unresolved days remain zero'
    ],
    stepCode: [
      'val answer = IntArray(temperatures.size)\nval stack = ArrayDeque<Int>()',
      'for (i in temperatures.indices) {',
      'while (stack.isNotEmpty() && temperatures[i] > temperatures[stack.last()]) {\n    val previous = stack.removeLast()\n    answer[previous] = i - previous\n}',
      'stack.addLast(i)',
      '}\nreturn answer'
    ],
    explanation: 'For one current day, the while loop may pop and resolve multiple earlier days; each popped index gets its own answer. Each index is pushed and popped once overall, so time is O(n) and extra space is O(n). The stack temperatures are non-increasing from bottom to top.',
    variants: [
      {
        variantKey: 'right-to-left',
        pattern: 'Monotonic Stack · Prune Future Candidates',
        goal: 'Scan backward, discarding future days that cannot be the next strictly warmer day.',
        example: 'temps = [70, 72] → [1, 0]',
        prompt: 'Chain the backward-scan steps:',
        steps: [
          'Create a zero-filled answer array and an empty stack of future-day indices',
          'Scan indices from the final day back to the first',
          'Discard stack-top days whose temperatures are no warmer than the current day',
          'If a candidate remains, record the distance to the nearest warmer day on top',
          'Push the current index as a candidate for earlier days',
          'Return the answer; days without a warmer candidate stay zero'
        ],
        stepCode: [
          'val answer = IntArray(temperatures.size)\nval stack = ArrayDeque<Int>()',
          'for (i in temperatures.lastIndex downTo 0) {',
          'while (stack.isNotEmpty() && temperatures[i] >= temperatures[stack.last()]) {\n    stack.removeLast()\n}',
          'if (stack.isNotEmpty()) answer[i] = stack.last() - i',
          'stack.addLast(i)',
          '}\nreturn answer'
        ],
        explanation: 'The while loop may pop multiple future candidates, but after pruning there is at most one answer write: it answers only the current day using the nearest valid index on top. Removing temperatures less than or equal to the current temperature enforces the strictly-warmer rule; after pushing the current day, stack temperatures are strictly decreasing from bottom to top. Each index is pushed and popped at most once, so time and extra space are O(n).'
      }
    ]
  },
  {
    id: 'sb-s3-daily-temperatures',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Daily Temperatures',
    pattern: 'Monotonic Stack · Wait Distance',
    goal: 'Compute how many days elapsed between a resolved index and its warmer day.',
    example: 'previous = 2, i = 5 → wait = 3',
    prompt: 'Fill in the answer assignment after popping `previous`:',
    codeTemplate: 'val previous = stack.removeLast()\nanswer[previous] = ___',
    answers: ['i - previous'],
    hint: 'The current day index minus the unresolved day index is the number of days waited.',
    explanation: 'Use indices rather than temperature differences; the result asks for elapsed days.',
    variants: [
      {
        variantKey: 'right-to-left',
        pattern: 'Monotonic Stack · Nearest Warmer Future Index',
        goal: 'Record the distance from the current day to the nearest warmer future day left on the stack.',
        example: 'i = 2, warmer index = 5 → wait = 3',
        prompt: 'Fill in the wait-time assignment when the stack top is the nearest warmer day:',
        codeTemplate: 'answer[i] = ___',
        answers: ['stack.last() - i'],
        hint: 'Subtract the current day index from the future warmer-day index.',
        explanation: 'The stack stores indices to the right of `i`; the nearest valid warmer day is at the top, so its index minus `i` is the wait.'
      }
    ]
  },
  {
    id: 'sb-s1-binary-search',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Binary Search',
    pattern: 'Binary Search · Halve a Sorted Search Space',
    goal: 'Return the index of target in a sorted array, or -1 if it is absent.',
    example: 'nums = [-1, 0, 3, 5, 9], target = 9 → 4',
    prompt: 'Which invariant makes ordinary binary search valid?',
    options: [
      'The target, if present, remains inside the inclusive search interval',
      'The midpoint is always equal to the target or its insertion point',
      'The array shrinks by removing its first and last values',
      'Each value is inspected exactly once'
    ],
    correctIndex: 0,
    explanation: 'Maintain an interval that contains every possible target location; each comparison discards the half that cannot contain it.'
  },
  {
    id: 'sb-s2-binary-search',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Binary Search',
    pattern: 'Binary Search · Inclusive Bounds',
    goal: 'Search a sorted array while preserving an inclusive [left, right] interval.',
    example: 'nums = [1, 3, 5, 7], target = 5 → 2',
    prompt: 'Order the binary search steps:',
    steps: [
      'Initialize left to 0 and right to the last valid index',
      'While left is not greater than right, compute a safe midpoint',
      'Return the midpoint if its value equals target',
      'Move left past mid if the midpoint is too small; otherwise move right before mid',
      'Return -1 when the interval becomes empty'
    ],
    stepCode: [
      'var left = 0\nvar right = nums.lastIndex',
      'while (left <= right) {\n    val mid = left + (right - left) / 2',
      'if (nums[mid] == target) return mid',
      'if (nums[mid] < target) left = mid + 1 else right = mid - 1',
      '}\nreturn -1'
    ],
    explanation: 'The inclusive interval uses `left <= right`; after an unsuccessful comparison, discard mid to guarantee progress.'
  },
  {
    id: 'sb-s3-binary-search',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Binary Search',
    pattern: 'Binary Search · Overflow-Safe Midpoint',
    goal: 'Calculate a midpoint without adding two potentially large indices.',
    example: 'left = 4, right = 10 → mid = 7',
    prompt: 'Fill in the Kotlin midpoint expression:',
    codeTemplate: 'val mid = ___',
    answers: ['left + (right - left) / 2'],
    hint: 'Add half the interval width to its lower bound.',
    explanation: 'This form avoids overflow from `(left + right) / 2` while selecting the lower midpoint.'
  },
  {
    id: 'sb-s1-rotated-search',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Search in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Identify the Sorted Half',
    goal: 'Search a rotated sorted array with distinct values in O(log n) time.',
    example: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0 → 4',
    prompt: 'After checking the midpoint, what lets you discard half the range?',
    options: [
      'At least one half is sorted; check whether target lies in that half',
      'The smaller endpoint is always the target',
      'The rotation point must be found with a linear scan first',
      'The midpoint is always the first element of the right half'
    ],
    correctIndex: 0,
    explanation: 'With distinct values, the rotation break can lie in only one half, so at least one half around mid is sorted. Its endpoint values let you test whether target could lie there; otherwise the target must be in the other half.'
  },
  {
    id: 'sb-s2-rotated-search',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Search in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Sorted-Half Decision',
    goal: 'Keep logarithmic search by identifying which half is ordered.',
    example: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 6 → 2',
    prompt: 'Order the loop decisions:',
    steps: [
      'Initialize inclusive left and right bounds',
      'Compute mid and return it if nums[mid] is target',
      'If the left endpoint value is no greater than the midpoint value, the left half is sorted',
      'Keep the left half only when target lies in [nums[left], nums[mid]); otherwise discard it',
      'If the right half is sorted, keep it only when target lies in (nums[mid], nums[right]]; otherwise discard it',
      'Return -1 if no index remains'
    ],
    stepCode: [
      'var left = 0\nvar right = nums.lastIndex',
      'val mid = left + (right - left) / 2\nif (nums[mid] == target) return mid',
      'if (nums[left] <= nums[mid]) {',
      'if (target >= nums[left] && target < nums[mid]) right = mid - 1 else left = mid + 1',
      '} else {\n    if (target > nums[mid] && target <= nums[right]) left = mid + 1 else right = mid - 1\n}',
      '}\nreturn -1'
    ],
    explanation: 'With distinct values, at least one half is sorted. First check nums[mid] and return on a match, so mid is excluded from all later ranges. If nums[left] <= nums[mid], the left half is sorted: target can be there only when nums[left] <= target < nums[mid]. The left endpoint is included, while mid is excluded because it was checked. If target is outside that range, the sorted half cannot contain it; the only remaining place it could be is the other half, so discard left through mid by setting left = mid + 1. Otherwise the right half is sorted. Keep it only when nums[mid] < target <= nums[right]; mid is excluded and the right endpoint is included. If target is outside that range, discard mid through right by setting right = mid - 1. If no remaining half contains target, repeated elimination empties the search interval and the function returns -1. Each step removes the checked midpoint and at least one half, preserving logarithmic search.'
  },
  {
    id: 'sb-s3-rotated-search',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Search in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Sorted Left Half',
    goal: 'Recognize when the left half from left through mid is sorted.',
    example: 'nums[left] = 4, nums[mid] = 7 → left side is sorted',
    prompt: 'Fill in the comparison that identifies a sorted left half:',
    codeTemplate: 'if (nums[left] ___ nums[mid]) { /* left half is sorted */ }',
    answers: ['<='],
    hint: 'The interval includes both the left endpoint and midpoint.',
    explanation: 'With distinct values, `nums[left] <= nums[mid]` means the left half is in sorted order.'
  },
  {
    id: 'sb-s1-find-min-rotated',
    deck: 'stackbinary',
    stage: 1,
    type: 'mcq',
    problem: 'Find Minimum in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Minimum Boundary',
    goal: 'Find the minimum value in a rotated sorted array of distinct values in O(log n).',
    example: 'nums = [3, 4, 5, 1, 2] → 1',
    prompt: 'When comparing nums[mid] with nums[right], which side can contain the minimum?',
    options: [
      'If nums[mid] > nums[right], it is to the right of mid; otherwise mid may still be the minimum',
      'The minimum is always at mid',
      'If nums[mid] < nums[right], discard the right side including mid',
      'Always move left one index at a time'
    ],
    correctIndex: 0,
    explanation: 'Compare against the right endpoint to identify which sorted segment contains the rotation minimum. When nums[mid] <= nums[right], mid remains a possible answer, so do not discard it.'
  },
  {
    id: 'sb-s2-find-min-rotated',
    deck: 'stackbinary',
    stage: 2,
    type: 'chain',
    problem: 'Find Minimum in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Keep the Candidate',
    goal: 'Narrow the range while retaining the minimum candidate.',
    example: 'nums = [4, 5, 6, 1, 2, 3] → 1',
    prompt: 'Order the search steps:',
    steps: [
      'Initialize left at the first index and right at the last',
      'While left is less than right, compute mid',
      'If nums[mid] is greater than nums[right], discard mid and the left side',
      'Otherwise keep mid and discard the right side after mid',
      'Return nums[left] when the bounds meet'
    ],
    stepCode: [
      'var left = 0\nvar right = nums.lastIndex',
      'while (left < right) {\n    val mid = left + (right - left) / 2',
      'if (nums[mid] > nums[right]) left = mid + 1',
      'else right = mid',
      '}\nreturn nums[left]'
    ],
    explanation: 'Use the overflow-safe midpoint `left + (right - left) / 2`. If nums[mid] > nums[right], the minimum is strictly to the right, so left = mid + 1. Otherwise mid may itself be the inflection minimum: set right = mid. Setting right = mid - 1 can evict the answer. This distinction from exact-match binary search is essential.'
  },
  {
    id: 'sb-s3-find-min-rotated',
    deck: 'stackbinary',
    stage: 3,
    type: 'syntax',
    problem: 'Find Minimum in Rotated Sorted Array',
    pattern: 'Modified Binary Search · Preserve Mid',
    goal: 'Keep mid in the candidate interval when it might be the minimum.',
    example: 'nums[mid] <= nums[right] → minimum is at mid or to its left',
    prompt: 'Fill in the right-bound update for the sorted right segment:',
    codeTemplate: 'if (nums[mid] > nums[right]) left = mid + 1 else right = ___',
    answers: ['mid'],
    hint: 'Unlike exact-match search, mid can still be the minimum candidate.',
    explanation: 'Setting `right = mid` retains the possible answer. Using `right = mid - 1` could discard the inflection minimum; use the overflow-safe midpoint `left + (right - left) / 2`.'
  }
];
