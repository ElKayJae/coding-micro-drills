// Two Pointers & Sliding Window drills.
const TWO_POINTER_DRILLS = [
      // DECK 2: TWO POINTERS & SLIDING WINDOW
      // =======================================================================

      // --- Stage 1: Select or identify (Easy) ---
      {
        id: 'tp-s1-1',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        problem: 'Valid Palindrome',
        pattern: 'Converging Two Pointers · O(n)',
        goal: 'Given a string `s`, return `true` if it reads the same forward and backward after converting uppercase letters to lowercase and ignoring non-alphanumeric characters.',
        example: 's = "A man, a plan, a canal: Panama" → true',
        prompt: 'Spot the two no-compiler Kotlin bugs in this Two Pointers palindrome setup:',
        codeTemplate: 'fun isPalindrome(s: String): Boolean {\n    val left = 0\n    val right = s.length - 1\n    while (left < right) {\n        while (left < right && !s[left].isAlphaNumeric()) left++\n        ...\n    }\n    return true\n}',
        options: [
          '`left`/`right` must be `var` (not `val`), and the stdlib method is `isLetterOrDigit()`',
          '`s.length` should be `s.size`, and `while` needs `left <= right`',
          '`s[left]` returns a `String` instead of a `Char`',
          'Kotlin does not allow nested `while` loops modifying outer pointers'
        ],
        correctIndex: 0,
        explanation: 'Pointers reassigned inside loops MUST use `var`, and Kotlin’s `Char` extension is `isLetterOrDigit()` (alongside `lowercaseChar()`).'
      },
      {
        id: 'tp-s1-2',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        problem: 'Container With Most Water',
        pattern: 'Greedy Two Pointers · O(n)',
        goal: 'Given an integer array `height`, imagine a vertical line at each index `i` running from `(i, 0)` to `(i, height[i])`. Neighboring lines are one unit apart. Choose two lines that, together with the x-axis, hold the maximum water.',
        example: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7] → 49',
        prompt: 'In Container With Most Water, why do we always move the pointer at the SHORTER line inward?',
        codeTemplate: 'val area = minOf(height[left], height[right]) * (right - left)\nmaxArea = maxOf(maxArea, area)\nif (height[left] < height[right]) left++ else right--',
        options: [
          'Width shrinks by 1, so only replacing the shorter bottleneck height can possibly increase area',
          'Moving the taller line causes integer overflow on large arrays',
          'Because `height` is guaranteed to be sorted in ascending order',
          'To avoid checking duplicate heights twice'
        ],
        correctIndex: 0,
        explanation: 'Area is `min(hL, hR) * width`. Moving the taller wall can never raise `min(hL, hR)` while width strictly shrinks by 1.'
      },
      {
        id: 'tp-s1-3',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        problem: 'Minimum Window Substring',
        pattern: 'Dynamic Sliding Window · O(|S| + |T|)',
        goal: 'Given strings `s` and `t`, return the minimum substring of `s` that contains every character in `t` (including duplicates), or `""` if none exists.',
        example: 's = "ADOBECODEBANC", t = "ABC" → "BANC"',
        prompt: 'As you shrink `left` past `c = s[left]`, when must `formed` (count of satisfied unique target chars) decrement by 1?',
        codeTemplate: 'val c = s[left]\nhave[c] = have.getOrDefault(c, 0) - 1\n// When does `formed` drop by 1?',
        options: [
          'Only when `c in need && have.getOrDefault(c, 0) < need.getValue(c)`',
          'Whenever `have.getOrDefault(c, 0) == 0` for any character `c`',
          'Every time `left` increments by 1',
          'Whenever `c in need`, even if `have.getOrDefault(c, 0) >= need.getValue(c)`'
        ],
        correctIndex: 0,
        explanation: 'If `have.getOrDefault(c, 0)` was greater than `need.getValue(c)` before removing `c`, subtracting one still leaves enough copies. `formed` drops only when the updated `have.getOrDefault(c, 0)` falls below `need.getValue(c)`.'
      },
      {
        id: 'tp-s1-4',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Pair in a Sorted Collection',
        pattern: 'Converging Two Pointers',
        goal: 'Find two values in a sorted array that add to a target, using constant extra space.',
        example: 'For target 11, a pair might be 3 and 8; the values are sorted from smallest to largest.',
        prompt: 'Why can two pointers move inward without skipping a possible answer?',
        options: [
          'Sorted order tells us which direction can increase or decrease the sum',
          'The left and right values are always equal in a sorted array',
          'Moving either pointer preserves every possible pair',
          'The technique works because the array is guaranteed to contain no duplicates'
        ],
        correctIndex: 0,
        explanation: 'If the sum is too small, moving the left pointer right is the move that can raise it; if too large, moving the right pointer left can lower it. Sorted order is the key prerequisite. For unsorted input, sort first (if allowed) or use a hash lookup.'
      },
      {
        id: 'tp-s1-5',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: A Valid Contiguous Range',
        pattern: 'Variable-Size Sliding Window',
        goal: 'Find the longest or shortest contiguous range that satisfies a condition that can be restored by moving the left boundary.',
        example: 'A substring must contain required character counts, or contain no repeated characters.',
        prompt: 'Which signal most strongly suggests a variable-size sliding window?',
        options: [
          'The answer is contiguous, and expanding or shrinking a window can maintain its validity',
          'The input is sorted and you need one pair with a target sum',
          'The answer depends only on the total frequency of each value',
          'The problem asks for an arbitrary pair of non-adjacent positions'
        ],
        correctIndex: 0,
        explanation: 'A sliding window is a strong fit for contiguous ranges when you can update the condition as the boundaries move. Check that the validity rule really supports this: for some conditions (for example, sums with negative numbers), shrinking is not guaranteed to restore validity, so a different technique may be needed.'
      },
      {
        id: 'tp-s1-6',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Fixed-Length Contiguous Range',
        pattern: 'Fixed-Size Sliding Window',
        goal: 'Find the maximum sum among all contiguous ranges of exactly k elements.',
        example: 'nums = [2, 1, 5, 1, 3], k = 3 → maximum sum 9',
        prompt: 'What should the window do after its first k elements are summed?',
        options: [
          'Slide one position: add the entering value and subtract the leaving value',
          'Restart the sum from scratch for every possible range',
          'Grow until the sum exceeds the current maximum, then stop',
          'Sort the values so the k largest are adjacent'
        ],
        correctIndex: 0,
        explanation: 'A fixed-size window reuses the previous sum: `newSum = oldSum + entering - leaving`. This makes the scan O(n), rather than summing each length-k range in O(nk).'
      },
      {
        id: 'tp-s1-7',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: In-Place Filtering of Sorted Data',
        pattern: 'Read / Write Pointers',
        goal: 'Remove duplicates from a sorted array in place while preserving the unique values at the front.',
        example: '[1, 1, 2, 2, 3] → unique prefix [1, 2, 3]',
        prompt: 'What is the key role of the slower pointer?',
        options: [
          'Track the end of the compacted unique prefix where the next new value is written',
          'Move backward to find the previous duplicate run',
          'Count every duplicate without changing the array',
          'Track a moving sum of the current values'
        ],
        correctIndex: 0,
        explanation: 'The read pointer scans every item; the write pointer advances only when a new value is found. Sorting makes duplicates adjacent, so each value can be compared with the last kept value.'
      },
      {
        id: 'tp-s1-8',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Detect a Cycle in a Linked List',
        pattern: 'Fast / Slow Pointers',
        goal: 'Determine whether following `next` links eventually revisits a node.',
        example: 'One pointer moves one link per step; another moves two.',
        prompt: 'Why can two pointers moving at different speeds detect a cycle without storing every visited node?',
        options: [
          'Inside a cycle, the faster pointer eventually laps and meets the slower pointer',
          'The faster pointer always reaches the list end first',
          'The pointers compare node values, so duplicate values reveal a cycle',
          'The slower pointer skips over the cycle entry'
        ],
        correctIndex: 0,
        explanation: 'Once both pointers are in the cycle, their relative distance changes by one node per iteration, so they eventually meet. This uses O(1) extra space and detects node identity, not repeated values.'
      },
      {
        id: 'tp-s1-9',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Pair Search Strategy',
        pattern: 'Hash Lookup vs. Two Pointers',
        goal: 'Find two elements at distinct indices that sum to a target; choose based on input order, space, and required output.',
        example: 'The same pair-sum goal can call for different strategies under different constraints.',
        prompt: 'Which approach best fits the stated input and output requirements?',
        options: [
          'Use a HashSet of seen values',
          'Use two pointers moving inward',
          'Use a HashMap from values to indices',
          'Use a sliding window over adjacent values'
        ],
        correctIndex: 0,
        explanation: 'Match the strategy to the constraints.',
        variants: [
          {
            variantKey: 'unsorted-existence',
            problem: 'Pair Search: Unsorted, Existence Only',
            pattern: 'HashSet Complement Lookup',
            goal: 'Determine whether any two elements at distinct indices in an unsorted array sum to a target in one pass.',
            example: 'nums = [8, 3, 5, 1], target = 9',
            prompt: 'Which approach checks each value against the complement it needs?',
            options: [
              'Use a HashSet of seen values',
              'Use two pointers moving inward without sorting',
              'Sort the array, then use two pointers',
              'Use a sliding window over adjacent values'
            ],
            correctIndex: 0,
            explanation: 'For each x, check whether target - x has already appeared, then add x to a HashSet. This is O(n) expected time and does not require the pair to be adjacent.'
          },
          {
            variantKey: 'sorted-constant-space',
            problem: 'Pair Search: Sorted, Constant Extra Space',
            pattern: 'Converging Two Pointers',
            goal: 'Find two elements at distinct indices that sum to a target in an already sorted array, using O(1) extra space.',
            example: 'nums = [1, 3, 4, 6, 8], target = 10',
            prompt: 'Which approach uses sorted order to adjust the sum without extra storage?',
            options: [
              'Use a HashSet of seen values',
              'Use two pointers moving inward',
              'Use a HashMap from values to indices',
              'Use a sliding window over adjacent values'
            ],
            correctIndex: 1,
            explanation: 'Start at both ends. If the sum is too small, move the left pointer up; if too large, move the right pointer down. Sorted order makes each move informative, and the scan uses O(1) extra space.'
          },
          {
            variantKey: 'unsorted-indices',
            problem: 'Pair Search: Return Original Indices',
            pattern: 'HashMap Complement-to-Index',
            goal: 'Find two elements at distinct indices that sum to a target in an unsorted array and return their original indices in one pass.',
            example: 'nums = [8, 3, 5, 1], target = 9 -> indices [0, 3]',
            prompt: 'What should the scan store so it can return the earlier value’s position?',
            options: [
              'A HashSet of seen values only',
              'Two pointers moving inward without sorting',
              'A HashMap from each seen value to its index',
              'A sliding window over adjacent values'
            ],
            correctIndex: 2,
            explanation: 'A HashMap stores each seen value with its index. For current value x, look up target - x before storing x. Unlike a set, the map preserves the position needed for the output.'
          }
        ]
      },
      {
        id: 'tp-s1-10',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Contiguous Range Strategy',
        pattern: 'Window vs. Prefix Sum',
        goal: 'Choose a technique for a contiguous-range problem based on its condition and value constraints.',
        example: 'A changed constraint can make a sliding window invalid.',
        prompt: 'Which approach best fits the stated range condition?',
        options: [
          'Use a fixed-size sliding window',
          'Use a variable-size sliding window',
          'Track running totals (prefix sums) with a frequency map',
          'Sort the values and use two pointers'
        ],
        correctIndex: 0,
        explanation: 'Check whether the range length is fixed and whether changing a boundary predictably changes validity.',
        variants: [
          {
            variantKey: 'fixed-length-window',
            problem: 'Range Strategy: Exactly k Elements',
            pattern: 'Fixed-Size Sliding Window',
            goal: 'Find the maximum average among all contiguous ranges of exactly k elements.',
            example: 'nums = [1, 12, -5, -6, 50, 3], k = 4',
            prompt: 'Which technique reuses work as each length-k range moves one position?',
            options: [
              'Use a fixed-size sliding window',
              'Use a variable-size sliding window',
              'Use prefix sums with a frequency map',
              'Sort the values and use two pointers'
            ],
            correctIndex: 0,
            explanation: 'The range length is always k, so keep one running sum: add the entering value and subtract the leaving value. Each move takes O(1), for O(n) total time.'
          },
          {
            variantKey: 'distinct-substring',
            problem: 'Range Strategy: Longest Distinct Substring',
            pattern: 'Variable-Size Sliding Window',
            goal: 'Find the longest substring with no repeated characters.',
            example: '"abcaef" -> longest length 5 ("bcaef")',
            prompt: 'Which technique grows a contiguous range and moves its left edge when a duplicate appears?',
            options: [
              'Use a fixed-size sliding window',
              'Use a variable-size sliding window',
              'Use prefix sums with a frequency map',
              'Sort the characters and use two pointers'
            ],
            correctIndex: 1,
            explanation: 'The valid range length changes. Expand the right edge, track character positions or counts, and advance the left edge until the duplicate is removed.'
          },
          {
            variantKey: 'positive-sum-window',
            problem: 'Range Strategy: Positive Values',
            pattern: 'Variable Window · Positive Values',
            goal: 'Find the shortest contiguous subarray whose sum is at least target; every array value is strictly positive.',
            example: 'nums = [2, 3, 1, 2, 4, 3], target = 7',
            prompt: 'Which technique can safely shrink the range when its sum reaches the target?',
            options: [
              'Use a fixed-size sliding window',
              'Use a variable-size sliding window',
              'Use prefix sums with a frequency map',
              'Sort the values and use two pointers'
            ],
            correctIndex: 1,
            explanation: 'Because every value is positive, expanding can only increase the sum and shrinking can only decrease it. That monotonic behavior makes a variable-size window valid.'
          },
          {
            variantKey: 'negative-sum-count',
            problem: 'Range Strategy: Exact Sum with Negative Values',
            pattern: 'Prefix Sum + Frequency Map',
            goal: 'A subarray is a consecutive block of neighboring values. Count the blocks that add up to k; values may be positive, zero, or negative.',
            example: 'nums = [1, -1, 1], k = 1. Matches: [1] (first), [1, -1, 1] (whole array), [1] (last) → 3.',
            prompt: 'Which technique still works when adding a value may raise or lower the running total?',
            options: [
              'Use a fixed-size sliding window',
              'Use a variable-size sliding window',
              'Use prefix sums with a frequency map',
              'Sort the values and use two pointers'
            ],
            correctIndex: 2,
            explanation: 'For each position, look for an earlier running total equal to the current total minus k. In this example the totals are 1, 0, 1; at the last value, total 0 has appeared twice, giving the whole array and the final [1]. The first [1] was counted at the first value. Negative values can make a total rise or fall, so a sum-based sliding window cannot safely decide which edge to move.'
          }
        ]
      },
      {
        id: 'tp-s1-11',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Edge Check: Repeated Characters in a Minimum Window',
        pattern: 'Sliding Window Counts',
        goal: 'A valid window must contain every character in t, including repeated characters.',
        example: 's = "AAABBC", t = "AABC"',
        prompt: 'Which is the shortest contiguous window containing two As, one B, and one C?',
        options: [
          '"AABBC"',
          '"ABBC"',
          '"AAABBC"',
          '"AABC"'
        ],
        correctIndex: 0,
        explanation: '"AABBC" contains the required two As, one B, and one C, and appears contiguously in s. "ABBC" has only one A; "AAABBC" works but is longer. Membership alone is not enough when t contains duplicates.'
      },
      {
        id: 'tp-s1-12',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Edge Check: Palindrome After Filtering',
        pattern: 'Empty Filtered String',
        goal: 'Ignore non-alphanumeric characters, then compare the remaining characters case-insensitively.',
        example: 's = "!!!" leaves no characters to compare.',
        prompt: 'Under the usual Valid Palindrome definition, what should the function return for s = "!!!"?',
        options: [
          'true: the remaining empty string is a palindrome',
          'false: a palindrome must contain at least one letter',
          'false: each punctuation mark counts as a mismatch',
          'Throw an error because both pointers must index a character'
        ],
        correctIndex: 0,
        explanation: 'After filtering, there are no mismatching characters, so the empty string is considered a palindrome. The pointer loop must stop safely once the left and right bounds meet or cross.'
      },
      {
        id: 'tp-s1-13',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Complexity Check: Minimum Window Substring',
        pattern: 'Two Moving Boundaries · O(|s| + |t|)',
        goal: 'Build character counts for t, then expand and shrink a window over s to find the shortest valid substring.',
        example: 'Both left and right move forward; neither pointer needs to move backward.',
        prompt: 'Which statement correctly explains why shrinking stays linear and gives the expected time and extra space for arbitrary characters?',
        options: [
          'Each pointer moves forward at most |s| times; counting maps use O(|s| + |t|) space, so expected time is O(|s| + |t|).',
          'The inner loop restarts the scan of s for each character in t, so time is O(|s| × |t|) and extra space is O(1).',
          'The left pointer can move backward after each shrink, so time is O(|s|²) and extra space is O(|t|).',
          'Each pointer moves forward at most |s| times, so time is O(|s| + |t|), and the counting maps use O(1) space for arbitrary characters.'
        ],
        correctIndex: 0,
        explanation: 'Building the required counts scans t once. Across the window scan, right advances at most |s| times and left also advances at most |s| times, so expected time is O(|s| + |t|). The character-count maps use O(|s| + |t|) space in the general case.'
      },
      {
        id: 'tp-s1-14',
        deck: 'twopointers',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: '3Sum',
        pattern: 'Sort + Anchor + Two Pointers',
        goal: 'Find all unique triplets at distinct indices that sum to zero.',
        example: 'nums = [-1, 0, 1, 2, -1, -4] → [[-1, -1, 2], [-1, 0, 1]]',
        prompt: 'After sorting, which strategy finds the triplets without repeating the same value combination?',
        options: [
          'Fix one value, scan the remainder with converging pointers, and skip adjacent duplicates',
          'Use a sliding window that expands until its sum reaches zero',
          'Use a HashSet of individual values and return the first three found',
          'Sort each possible triplet and compare it with every previous triplet'
        ],
        correctIndex: 0,
        explanation: 'Sorting makes the two-pointer sum directional and places duplicates together. Skipping repeated anchors and pointer values prevents duplicate triplets while keeping the main scan O(n²).'
      },
      {
        id: 'tp-s1-15',
        deck: 'twopointers',
        stage: 1,
        type: 'multi',
        problem: 'Minimum Window Substring',
        pattern: 'Window Frequency Invariant',
        goal: 'Use `need` and `have` as frequency maps, and `formed` to count distinct target characters that meet their required frequency.',
        example: 'For t = "AABC", the window needs two As, one B, and one C.',
        prompt: 'For target AABC, select all true statements about `need`, `have`, and `formed`:',
        options: [
          '`need[\'A\']` is 2 because the target contains two As.',
          '`have` is a frequency map, so `have[\'A\']` is 2 when the window contains two As.',
          '`formed` increases once when the window gains its second A; extra As do not increase it again.',
          'Each A in the window contributes one to `formed`.'
        ],
        correctIndices: [0, 1, 2],
        explanation: '`need` stores required frequencies and `have` stores current window frequencies. `formed` counts distinct required characters that have reached their needs: it increases once when A reaches two copies, not once for every A.'
      },
      {
        id: 'tp-s1-16',
        deck: 'twopointers',
        stage: 1,
        type: 'multi',
        problem: 'When Is a Variable-Size Sum Window Valid?',
        pattern: 'Non-Negative Sum · Monotonic Boundaries',
        goal: 'Find the shortest non-empty contiguous range with sum at least a positive target.',
        example: 'nums = [2, 1, 3], target = 4 → shortest range [1, 3]',
        prompt: 'When every number is non-negative, select all true statements about this sliding-window strategy:',
        options: [
          'Extending the right boundary cannot decrease the window sum.',
          'Removing the leftmost value cannot increase the window sum.',
          'Once the sum reaches target, shrinking from the left can find a shorter valid range.',
          'The same expand-and-shrink decisions are always safe when negative numbers are allowed.'
        ],
        correctIndices: [0, 1, 2],
        explanation: 'With non-negative values, extending right cannot lower the sum and removing from left cannot raise it, so the boundaries give predictable feedback. Negative values break that monotonic behavior, so the same rule is not generally valid.'
      },

      // --- Stage 2: Chain the Blueprint (Medium) ---
      {
        id: 'tp-s2-1',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: '3Sum',
        pattern: 'Sort + Converging Two Pointers · O(n²)',
        goal: 'Given an integer array `nums`, return all unique triplets at pairwise distinct indices whose values sum to `0`.',
        example: 'nums = [-1, 0, 1, 2, -1, -4] → [[-1, -1, 2], [-1, 0, 1]]',
        prompt: 'Chain the O(n²) 3Sum algorithm steps in exact execution order:',
        steps: [
          'Sort the values and create an empty list for unique triplets',
          'Choose each possible first value, skipping duplicate anchors',
          'Set two pointers to the remaining range',
          'While the pointers have not crossed, calculate the three-value sum',
          'If the sum is too small move the left pointer up; if too large move the right pointer down',
          'When the sum is zero, save the triplet, move both pointers, and skip duplicate values',
          'Return the collected triplets after every anchor is processed'
        ],
        stepCode: [
          'nums.sort()\nval result = mutableListOf<List<Int>>()',
          'for (i in 0 until nums.size - 2) {\n    if (i > 0 && nums[i] == nums[i - 1]) continue',
          'var left = i + 1\nvar right = nums.size - 1',
          'while (left < right) {\n    val sum = nums[i] + nums[left] + nums[right]',
          'if (sum < 0) {\n    left++\n} else if (sum > 0) {\n    right--\n} else {',
          'result.add(listOf(nums[i], nums[left], nums[right]))\nleft++\nright--\nwhile (left < right && nums[left] == nums[left - 1]) left++\nwhile (left < right && nums[right] == nums[right + 1]) right--\n}',
          '}\n}\nreturn result'
        ],
        explanation: 'Sorting unlocks O(n) two-pointer convergence per anchor `i` AND makes duplicate triplet skipping as simple as checking `nums[idx] == nums[idx - 1]`.'
      },
      {
        id: 'tp-s2-2',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Longest Substring Without Repeating Characters',
        pattern: 'Dynamic Sliding Window · O(n)',
        goal: 'Given a string `s`, find the length of the longest contiguous substring without duplicate characters.',
        example: 's = "abcabcbb" → 3 ("abc")',
        prompt: 'Chain the dynamic Sliding Window steps in exact order:',
        steps: [
          'Initialize the left boundary, best length, and an empty set of window characters',
          'Move the right boundary across the string',
          'While the new character is already in the window, remove from the left and shrink',
          'Add the new character and update the best window length'
        ],
        stepCode: [
          'var left = 0\nvar maxLen = 0\nval seen = hashSetOf<Char>()',
          'for (right in s.indices) {',
          'while (s[right] in seen) {\n    seen.remove(s[left])\n    left++\n}',
          'seen.add(s[right])\nmaxLen = maxOf(maxLen, right - left + 1)\n}'
        ],
        explanation: 'Shrinking `left` in a `while` loop restores the unique-character invariant BEFORE adding `s[right]` and measuring `right - left + 1`.'
      },
      {
        id: 'tp-s2-3',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Minimum Window Substring',
        pattern: 'Expand-Contract Sliding Window · O(|S| + |T|)',
        goal: 'Find the shortest substring in `s` covering all character counts of `t`; return an empty string if no such substring exists.',
        example: 's = "ADOBECODEBANC", t = "ABC" → "BANC"',
        prompt: 'Chain the full Minimum Window Substring algorithm, including setup and returning the result:',
        steps: [
          'Return an empty string immediately if the target has no characters',
          'Count required characters and record how many distinct characters must be matched',
          'Initialize current-window counts, match tracking, and best-window boundaries',
          'Expand the right edge, update its character count, and track newly satisfied requirements',
          'While all requirements are met, save a shorter window if found',
          'Before shrinking the left edge, detect whether removing that character breaks a requirement',
          'Return an empty string if no valid window was found; otherwise return the best substring'
        ],
        stepCode: [
          'if (t.isEmpty()) return ""',
          'val need = mutableMapOf<Char, Int>()\nfor (c in t) need[c] = need.getOrDefault(c, 0) + 1\nval required = need.size',
          'val have = mutableMapOf<Char, Int>()\nvar formed = 0\nvar left = 0\nvar minLen = Int.MAX_VALUE\nvar bestStart = -1',
          'for (right in s.indices) {\n    val c = s[right]\n    have[c] = have.getOrDefault(c, 0) + 1\n    if (c in need && have.getValue(c) == need.getValue(c)) formed++',
          'while (formed == required) {\n    if (right - left + 1 < minLen) {\n        minLen = right - left + 1\n        bestStart = left\n    }',
          'val outgoing = s[left]\nif (outgoing in need && have.getValue(outgoing) == need.getValue(outgoing)) formed--\nhave[outgoing] = have.getValue(outgoing) - 1\nleft++\n}',
          '}\nreturn if (bestStart == -1) "" else s.substring(bestStart, bestStart + minLen)'
        ],
        explanation: '`have` starts as an empty frequency map, so every count is incremented from 0. `formed` tracks how many distinct required characters have reached their needed counts. When shrinking the window, check the count before decrementing it; losing a required copy makes the window invalid. Each boundary only moves forward, so the scan is linear.'
      },
      {
        id: 'tp-s2-4',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Maximum Sum of a Fixed-Length Window',
        pattern: 'Fixed-Size Sliding Window · O(n)',
        goal: 'Find the maximum sum among all length-k contiguous ranges.',
        example: 'nums = [2, 1, 5, 1, 3], k = 3 → 9',
        prompt: 'Chain the efficient fixed-window scan:',
        steps: [
          'Sum the first k values to create the initial window',
          'Use the initial window as the best sum so far',
          'Slide one position at a time by adding the entering value and removing the leaving value',
          'Update the best sum after every slide'
        ],
        stepCode: [
          'var windowSum = 0\nfor (i in 0 until k) windowSum += nums[i]',
          'var maxSum = windowSum',
          'for (right in k until nums.size) {\n    windowSum += nums[right] - nums[right - k]',
          'maxSum = maxOf(maxSum, windowSum)\n}\nreturn maxSum'
        ],
        explanation: 'Only two values change when a fixed-size window slides. Reusing the old sum makes the scan O(n) time and O(1) extra space.'
      },
      {
        id: 'tp-s2-5',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Detect a Cycle in a Linked List',
        pattern: 'Fast / Slow Pointers · O(1) Space',
        goal: 'Detect a cycle using two references that move at different speeds.',
        example: 'A cycle exists if `slow` and `fast` eventually refer to the same node.',
        prompt: 'Put the Floyd cycle-detection steps in order:',
        steps: [
          'Place both pointers at the list head',
          'While two safe moves are possible, advance one pointer once and the other twice',
          'After moving, return true if both pointers reference the same node',
          'If the fast pointer reaches the end, return false'
        ],
        stepCode: [
          'var slow = head\nvar fast = head',
          'while (fast != null && fast.next != null) {\n    slow = slow?.next\n    fast = fast.next?.next',
          'if (slow === fast) return true',
          '}\nreturn false'
        ],
        explanation: 'The loop guard makes the two-step advance safe. Comparing references detects revisiting the same node even if different nodes contain equal values.'
      },
      {
        id: 'tp-s2-6',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Container With Most Water',
        pattern: 'Greedy Converging Pointers · O(n)',
        goal: 'Given vertical lines at array indices with one unit between neighbors, find the maximum water area.',
        example: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7] → 49',
        prompt: 'Chain the two-pointer scan. The step that moves a boundary should also explain why that boundary is chosen:',
        steps: [
          'Place pointers at both ends and initialize the best area',
          'While the pointers have not met, calculate and compare the current area',
          'Move a shorter boundary inward because it limits height; either boundary may move on a tie',
          'Return the best area after the pointers meet'
        ],
        stepCode: [
          'var left = 0\nvar right = height.lastIndex\nvar maxArea = 0',
          'while (left < right) {\n    val area = minOf(height[left], height[right]) * (right - left)\n    maxArea = maxOf(maxArea, area)',
          'if (height[left] < height[right]) left++ else right--',
          '}\nreturn maxArea'
        ],
        explanation: 'The shorter line limits the area. Moving the taller line cannot raise that limiting height, while the width shrinks, so only moving a shorter boundary can lead to a better area.'
      },
      {
        id: 'tp-s2-7',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Valid Palindrome',
        pattern: 'Filter + Converging Pointers',
        goal: 'Ignore non-alphanumeric characters and compare the remaining characters without building a filtered copy.',
        example: 's = "A,bA" → true',
        prompt: 'Chain the in-place palindrome check, including safe pointer bounds:',
        steps: [
          'Place pointers at both ends of the string',
          'Move the left pointer past non-alphanumeric characters while bounds remain valid',
          'Move the right pointer past non-alphanumeric characters while bounds remain valid',
          'Compare the lowercase characters; reject a mismatch or move both pointers inward',
          'Accept when the pointers meet or cross'
        ],
        stepCode: [
          'var left = 0\nvar right = s.lastIndex',
          'while (left < right && !s[left].isLetterOrDigit()) left++',
          'while (left < right && !s[right].isLetterOrDigit()) right--',
          'if (s[left].lowercaseChar() != s[right].lowercaseChar()) return false\nleft++\nright--',
          '}\nreturn true'
        ],
        explanation: 'The boundary checks prevent indexing beyond the remaining range, including when the string contains only punctuation. Comparing lowercase characters avoids constructing a filtered, normalized copy.'
      },
      {
        id: 'tp-s2-8',
        deck: 'twopointers',
        stage: 2,
        type: 'chain',
        problem: 'Remove Duplicates From a Sorted Array',
        pattern: 'Read / Write Pointers · O(n)',
        goal: 'Compact unique values into the front of a sorted array in place and return the unique-prefix length.',
        example: '[1, 1, 2, 2, 3] → prefix [1, 2, 3], length 3',
        prompt: 'Order the read/write pointer steps, including the empty-array case:',
        steps: [
          'Return zero for an empty array; otherwise start the write pointer after the first value',
          'Scan the remaining values with a read pointer',
          'When a value differs from the last kept value, copy it forward and advance the write pointer',
          'Return the write position as the unique-prefix length'
        ],
        stepCode: [
          'if (nums.isEmpty()) return 0\nvar write = 1',
          'for (read in 1 until nums.size) {',
          'if (nums[read] != nums[write - 1]) {\n    nums[write] = nums[read]\n    write++\n}',
          '}\nreturn write'
        ],
        explanation: 'Because the input is sorted, a value is new exactly when it differs from the last value kept. `read` scans every element while `write` advances only for unique values.'
      },

      // --- Stage 3: Write Kotlin syntax (Hard / No-Compiler Boss) ---
      {
        id: 'tp-s3-1',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Longest Substring Without Repeating Characters',
        pattern: 'Inclusive Window Size Formula',
        goal: 'Compute the exact character count of the current inclusive sliding window `[left, right]`.',
        example: 'left = 1, right = 3 ("bca") → windowLen = 3',
        prompt: 'Type the exact Kotlin expression for the inclusive window length between `left` and `right`:',
        codeTemplate: 'seen.add(s[right])\nval windowLen = ___\nmaxLen = maxOf(maxLen, windowLen)',
        answers: ['right - left + 1'],
        hint: 'Sanity-check when `left == 2` and `right == 2`: the window has 1 character.',
        explanation: 'Off-by-one errors on `right - left + 1` are classic no-compiler bugs. Always verify with a 1-element window (`left == right`).'
      },
      {
        id: 'tp-s3-2',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Container With Most Water',
        pattern: 'Two-Pointer Area Calculation',
        goal: 'At indices `left` and `right`, each index step is one horizontal unit. Calculate the container area using the shorter line and the horizontal distance between the lines.',
        example: 'height[1] = 8, height[8] = 7 → area = 7 * 7 = 49',
        prompt: 'Type the exact Kotlin area expression multiplying the bottleneck height by the width:',
        codeTemplate: 'while (left < right) {\n    val area = ___\n    maxArea = maxOf(maxArea, area)\n    if (height[left] < height[right]) left++ else right--\n}',
        answers: [
          'minOf(height[left], height[right]) * (right - left)',
          '(right - left) * minOf(height[left], height[right])'
        ],
        hint: 'Use `minOf(height[left], height[right])` times `(right - left)`.',
        explanation: 'Kotlin’s `minOf(a, b)` avoids `Math.min(...)` imports and keeps no-compiler code clean and readable.'
      },
      {
        id: 'tp-s3-3',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Valid Palindrome',
        pattern: 'Case-Normalized Char Comparison',
        goal: 'Compare the alphanumeric characters at `left` and `right` case-insensitively without deprecated `toLowerCase()`.',
        example: "s[left] = 'A', s[right] = 'a' → both become 'a'",
        prompt: 'Type the exact Kotlin expression to lowercase `s[left]` as a `Char`:',
        codeTemplate: 'if (___ != s[right].lowercaseChar()) {\n    return false\n}',
        answers: ['s[left].lowercaseChar()'],
        hint: 'Call `.lowercaseChar()` directly on `s[left]`.',
        explanation: '`s[left].lowercaseChar()` returns a `Char` (not a `String`), matching `s[right].lowercaseChar()` cleanly.'
      },
      {
        id: 'tp-s3-4',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Maximum Sum of a Fixed-Length Window',
        pattern: 'Window Slide Update',
        goal: 'Update `windowSum` for the next length-k window as `right` advances.',
        example: 'The previous window ends at `right - 1`; the new one removes index `right - k`.',
        prompt: 'Type the Kotlin update that adds the entering value and removes the leaving value:',
        codeTemplate: 'windowSum += ___',
        answers: ['nums[right] - nums[right - k]'],
        hint: 'Add the new rightmost item, then subtract the item just outside the new window.',
        explanation: 'The window changes by exactly two elements: the new `nums[right]` enters and `nums[right - k]` leaves.'
      },
      {
        id: 'tp-s3-5',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Detect a Cycle in a Linked List',
        pattern: 'Safe Fast-Pointer Advance',
        goal: 'Advance a nullable Kotlin node reference by two links.',
        example: 'fast = nodeA → nodeA.next → nodeA.next.next',
        prompt: 'Type the null-safe expression for moving `fast` two links forward:',
        codeTemplate: 'fast = ___',
        answers: ['fast?.next?.next'],
        hint: 'Use a safe call at each nullable link.',
        explanation: 'Each `?.` stops traversal if the current node or its next link is null. The loop condition should also ensure the two-step move is safe before comparing pointers.'
      },
      {
        id: 'tp-s3-6',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Remove Duplicates From a Sorted Array',
        pattern: 'Read / Write Pointer Update',
        goal: 'Keep the new unique value at the next write position, then advance that position.',
        example: 'write = 1, nums[read] = 2 → nums[1] = 2, then write = 2',
        prompt: 'Complete the Kotlin statement that stores the newly found unique value:',
        codeTemplate: 'if (nums[read] != nums[write - 1]) {\n    ___\n}',
        answers: ['nums[write++] = nums[read]', 'nums[write] = nums[read]; write++'],
        hint: 'Write at the boundary of the unique prefix, then move the boundary forward.',
        explanation: 'The write pointer marks the next free slot in the unique prefix. Since the input is sorted, comparing with `nums[write - 1]` is enough to detect a new value.'
      },
      {
        id: 'tp-s3-7',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Minimum Window Substring',
        pattern: 'Window Frequency Increment',
        goal: 'Add the new right-side character to the current window frequency map.',
        example: 'have[c] = 2 before adding c → have[c] becomes 3',
        prompt: 'Type the null-safe map update for the newly added character:',
        codeTemplate: 'val c = s[right]\n___\nif (c in need && have[c] == need[c]) formed++',
        answers: ['have[c] = have.getOrDefault(c, 0) + 1'],
        hint: 'Read the old count with a zero default, then increment it.',
        explanation: 'After updating the count, `formed` increases only when a required character reaches its needed frequency for the first time.'
      },
      {
        id: 'tp-s3-8',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Minimum Window Substring',
        pattern: 'Window Validity Before Shrinking',
        goal: 'Here, `need` stores target frequencies and `have` stores current window frequencies. Detect whether removing `s[left]` will make a required character fall below its needed count.',
        example: "need['A'] = 2 and have['A'] = 2 → removing 'A' makes the window invalid",
        prompt: 'Type the condition that decrements `formed` before the left character is removed:',
        codeTemplate: 'val c = s[left]\n___\nhave[c] = have.getOrDefault(c, 0) - 1\nleft++',
        answers: ['if (c in need && have.getOrDefault(c, 0) == need.getValue(c)) formed--'],
        hint: 'Check the count before subtracting; only the last required copy breaks validity.',
        explanation: 'When the current count exactly meets the requirement, removing one copy drops that character below its target. Extra copies can be removed without changing `formed`.'
      },
      {
        id: 'tp-s3-9',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Longest Substring Without Repeating Characters',
        pattern: 'Duplicate Removal From a Set',
        goal: 'Remove the leftmost character from `seen` while shrinking a window that contains a duplicate.',
        example: 's = "abca", right = 3 → remove "a" at the left before adding the new "a"',
        prompt: 'Type the set update inside the duplicate-shrinking loop:',
        codeTemplate: 'while (s[right] in seen) {\n    ___\n    left++\n}',
        answers: ['seen.remove(s[left])'],
        hint: 'Remove the character at the current left boundary before advancing it.',
        explanation: 'The loop may need to remove multiple characters until the repeated right-side character is no longer in the window.'
      },
      {
        id: 'tp-s3-10',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: '3Sum',
        pattern: 'Sorted Sum Direction',
        goal: 'Move the pointer that can bring a nonzero three-value sum closer to zero.',
        example: 'After sorting, a negative sum needs a larger value; a positive sum needs a smaller one.',
        prompt: 'Complete the pointer update for the positive-sum branch:',
        codeTemplate: 'if (sum < 0) left++ else if (sum > 0) ___',
        answers: ['right--'],
        hint: 'The right side holds the largest remaining value in the sorted range.',
        explanation: 'When the sum is too large, move the right pointer left to try a smaller value. The zero-sum case is handled separately by recording a triplet and skipping duplicates.'
      },
      {
        id: 'tp-s3-11',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: '3Sum',
        pattern: 'Skip Duplicate Values',
        goal: 'After recording a triplet and advancing `left`, skip repeated values so the same triplet is not added again.',
        example: 'nums = [-1, -1, 0, 1, 1]; after using left value -1, skip its adjacent duplicate',
        prompt: 'Type the duplicate condition used while advancing `left`:',
        codeTemplate: 'left++\nwhile (left < right && ___) left++',
        answers: ['nums[left] == nums[left - 1]'],
        hint: 'The sorted array places duplicate values next to the value just used.',
        explanation: 'The `left < right` guard prevents crossing the pointers, and comparing against `left - 1` skips the value already used in the triplet.'
      },
      {
        id: 'tp-s3-12',
        deck: 'twopointers',
        stage: 3,
        type: 'syntax',
        problem: 'Valid Palindrome',
        pattern: 'Skip Non-Alphanumeric Characters',
        goal: 'Advance `left` over punctuation and spaces before comparing characters.',
        example: 's = "a,b"; if left points to the comma, skip it',
        prompt: 'Complete the Kotlin condition that skips a non-alphanumeric character:',
        codeTemplate: 'while (left < right && ___) left++',
        answers: ['!s[left].isLetterOrDigit()', 's[left].isLetterOrDigit().not()'],
        hint: 'Use Kotlin’s `Char.isLetterOrDigit()` and negate the result.',
        explanation: 'The boundary check keeps the pointer in range, and `isLetterOrDigit()` matches the problem definition for characters to compare.'
      }
    ];
