    // =========================================================================
    // QUESTION BANK: 3-Stage Scaffolded Ramp + Full Problem Context
    // Stage 1: Select or identify the relevant concepts
    // Stage 2: Chain the Blueprint (Step Ordering)
    // Stage 3: Write Kotlin syntax (No-Compiler Fill-in-the-Blank)
    // =========================================================================
    const DRILLS = [
      // =======================================================================
      // DECK 1: ARRAYS & HASHING + KOTLIN GOTCHAS
      // =======================================================================

      // --- Stage 1: Select or identify (Easy) ---
      {
        id: 'ah-s1-1',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        problem: 'Valid Anagram',
        pattern: 'Frequency Array · O(n)',
        goal: 'Given two lowercase ASCII strings `s` and `t`, return `true` if `t` is an anagram of `s` in O(n) time and O(1) space.',
        example: 's = "anagram", t = "nagaram" → true',
        prompt: 'Spot the no-compiler Kotlin syntax error in this starter guard & frequency array setup:',
        codeTemplate: 'fun isAnagram(s: String, t: String): Boolean {\n    if (s.size != t.size) return false\n    val freq = intArray(26)\n    ...\n}',
        options: [
          'Use `s.length != t.length` (String property) and capitalized `IntArray(26)`',
          'Use `s.count() != t.count()` and `Array<Int>(26)`',
          'Use `s.length() != t.length()` with parentheses',
          '`val freq` must be `var freq` to mutate array elements'
        ],
        correctIndex: 0,
        explanation: 'In Kotlin, `String` uses `.length` (arrays/lists use `.size`), and primitive arrays use capital `IntArray(26)`. Note that `val freq` IS valid when mutating elements inside the array!'
      },
      {
        id: 'ah-s1-2',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        problem: 'Group Anagrams',
        pattern: 'HashMap Grouping · O(n · k)',
        goal: 'Group an array of strings `strs` into sublists of anagrams. Return the grouped lists in any order.',
        example: 'strs = ["eat","tea","tan","ate","nat","bat"] → [["eat","tea","ate"],["tan","nat"],["bat"]]',
        prompt: 'Why will using a raw `IntArray(26)` directly as a `HashMap` key fail in Kotlin?',
        codeTemplate: 'val groups = hashMapOf<IntArray, MutableList<String>>()\nval counts = IntArray(26)\n// populate counts...\ngroups.getOrPut(counts) { mutableListOf() }.add(str)',
        options: [
          'Kotlin arrays compare by reference (`===`) for `equals`/`hashCode`, so identical counts never match',
          '`IntArray` throws an exception when used as a generic map key',
          '`getOrPut` only works when the key type is `String` or `Int`',
          '`IntArray(26)` defaults to `null` elements'
        ],
        correctIndex: 0,
        explanation: 'In Kotlin/JVM, `IntArray` inherits reference equality (`===`). Always convert frequency counts into a canonical `String` key (like `counts.joinToString("#")` or sorted chars) before putting into a `HashMap`.'
      },
      {
        id: 'ah-s1-3',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        problem: 'Product of Array Except Self',
        pattern: 'Prefix & Suffix Sweep · O(n)',
        goal: 'Return an array `result` where `result[i]` equals the product of all elements of `nums` except `nums[i]`, in O(n) time without using division.',
        example: 'nums = [1, 2, 3, 4] → [24, 12, 8, 6]',
        prompt: 'Spot the logic bug in the backward suffix pass below:',
        codeTemplate: 'fun productExceptSelf(nums: IntArray): IntArray {\n    val result = IntArray(nums.size)\n    // Forward pass already stored left products in result[i]\n    var rightProd = 1\n    for (i in nums.size - 1 downTo 0) {\n        result[i] = rightProd\n        rightProd *= nums[i]\n    }\n    return result\n}',
        options: [
          '`result[i] = rightProd` overwrites the left product instead of multiplying with `*=`',
          '`rightProd` must be initialized to `0` instead of `1`',
          'The reverse loop should run `downTo 1` instead of `0`',
          '`rightProd *= nums[i]` must execute before updating `result[i]`'
        ],
        correctIndex: 0,
        explanation: 'Using `=` wipes out the forward sweep! Use `result[i] *= rightProd` so each slot combines its prefix product with its suffix product.'
      },
      {
        id: 'ah-s1-4',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Membership or Count?',
        pattern: 'Choose the Right Data Structure',
        goal: 'Choose a structure based on whether you need membership, counts, or associated values.',
        example: 'Question: “Have I seen this value?” differs from “How many times?”',
        prompt: 'You need to know whether a value has appeared before, but do not need its count. Which structure best matches that job?',
        options: [
          'A HashSet, for fast membership checks without storing counts',
          'A HashMap<Int, Int>, because every lookup must store a frequency',
          'A sliding window, because values are visited in sequence',
          'A sorted list, because membership checks are always O(1)'
        ],
        correctIndex: 0,
        explanation: 'Choose a HashSet when the question is only “have I seen this?” Use a HashMap when you need extra information such as a count or index. The required operation—not just the input type—should guide the structure.'
      },
      {
        id: 'ah-s1-5',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Before-and-After Aggregates',
        pattern: 'Prefix / Suffix Scan',
        goal: 'For every position, combine information from the elements before it and after it in linear time, without division.',
        example: 'At index i, use a left aggregate and a right aggregate; neither includes the value at i.',
        prompt: 'Which general technique fits this shape of problem best?',
        options: [
          'Two directional scans that build prefix and suffix aggregates',
          'A sliding window that expands until it contains every value',
          'Binary search on the answer, even when there is no monotonic condition',
          'A HashSet, because it stores the order of previous values'
        ],
        correctIndex: 0,
        explanation: 'When each answer depends on everything to the left and right, prefix and suffix scans let you build those aggregates in O(n) time. This pattern applies beyond products; the aggregate could be a sum, minimum, or other composable value.'
      },
      {
        id: 'ah-s1-6',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Find a Complement',
        pattern: 'Hash Lookup · One Pass',
        goal: 'Find whether two elements at distinct indices in an unsorted input add to a target, without sorting first.',
        example: 'target = 10; after seeing 4, a later 6 completes the pair.',
        prompt: 'What should you remember while scanning so each new value can be checked against its needed complement?',
        options: [
          'Previously seen values in a HashSet (or a HashMap if their indices are needed)',
          'Only the current maximum and minimum values',
          'A fixed-size sliding window, because the pair must be adjacent',
          'The full input sorted after every new value'
        ],
        correctIndex: 0,
        explanation: 'For each value x, look for target - x among previously seen values, then add x. A set is enough to detect existence; use a map when the answer also needs an index. This relies on fast hash lookups, not adjacency.'
      },
      {
        id: 'ah-s1-7',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Count Target-Sum Subarrays',
        pattern: 'Prefix Sum + Frequency Map',
        goal: 'A subarray is a consecutive block of neighboring values. Count the blocks that add up to k; values may be positive, zero, or negative.',
        example: 'nums = [1, -1, 1], k = 1. Matches: [1] (first), [1, -1, 1] (whole array), [1] (last) → 3.',
        prompt: 'Which approach counts every matching block even when a negative value can lower the running total?',
        options: [
          'Track running totals (prefix sums) and how often each has appeared in a map',
          'Use a sliding window and shrink whenever the sum exceeds k',
          'Sort the values, then use two pointers to preserve contiguity',
          'Use a HashSet of values without storing prefix totals'
        ],
        correctIndex: 0,
        explanation: 'Start with a running total of 0 before the array. The totals after each value are 1, 0, 1. For each position, look for an earlier total equal to the current total minus k. After the first 1, the current total is 1, so we look for 1 - 1 = 0; the initial 0 gives the first [1]. After -1, the current total is 0, so we look for 0 - 1 = -1; none has appeared. After the last 1, we look for 1 - 1 = 0; 0 has appeared twice (before the array and after [1, -1]), giving [1, -1, 1] and the last [1]. That is 1 + 0 + 2 = 3 blocks. Negative values can make a total rise or fall, so you cannot safely shrink a window just because its sum is too large.'
      },
      {
        id: 'ah-s1-8',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Build a Stable Grouping Key',
        pattern: 'Canonical Representation + HashMap',
        goal: 'Group different inputs that represent the same underlying signature.',
        example: '"arc", "car", and "rac" should share one group.',
        prompt: 'What property must the key have so equivalent inputs reliably land in the same HashMap bucket?',
        options: [
          'It must be a stable canonical value with value-based equality',
          'It should be a freshly allocated IntArray, since arrays compare by contents by default',
          'It must preserve the input order exactly',
          'It should use the original mutable input as the key'
        ],
        correctIndex: 0,
        explanation: 'Normalize equivalent inputs to the same immutable value—for example, sorted characters or a frequency signature serialized consistently. On the JVM, a raw IntArray key uses reference equality; a new array with identical counts is not an equal key.'
      },
      {
        id: 'ah-s1-9',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Top K Under Different Constraints',
        pattern: 'Heap vs. Bucket Trade-Off',
        goal: 'Return the k most frequent items from a large collection of distinct values.',
        example: 'There are u unique values and k is much smaller than u.',
        prompt: 'After counting frequencies, which approach is often attractive when k is small relative to u?',
        options: [
          'A min-heap of size k, giving O(u log k) selection work',
          'Sort the entire original input after every frequency update',
          'Use a sliding window over the distinct values',
          'Scan a frequency array indexed by the values, even if values are unbounded'
        ],
        correctIndex: 0,
        explanation: 'A size-k min-heap keeps only the best candidates and is useful when k is small. Bucket grouping can achieve O(n) when frequencies have a bounded range, at the cost of O(n) bucket storage. Constraints determine the trade-off.'
      },
      {
        id: 'ah-s1-10',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Transfer Check: Top K Under Changing Constraints',
        pattern: 'Constraint-Sensitive Top K',
        goal: 'Choose a selection strategy after the item frequencies have been counted.',
        example: 'The best choice depends on k, the number of unique values, and the required runtime.',
        prompt: 'Which approach best fits these constraints?',
        options: [
          'Keep a min-heap of at most k entries',
          'Group values into buckets by frequency',
          'Sort all unique values by frequency',
          'Use a sliding window over the values'
        ],
        correctIndex: 0,
        explanation: 'The constraints determine the trade-off.',
        variants: [
          {
            variantKey: 'small-k-heap',
            problem: 'Top K: k Is Small',
            pattern: 'Min-Heap for Small k',
            goal: 'Return the k most frequent values from u unique values, where k is much smaller than u.',
            example: 'u = 100,000; k = 10; target selection work is O(u log k).',
            prompt: 'After counting frequencies, which approach fits the small-k requirement?',
            options: [
              'Keep a min-heap of at most k entries',
              'Group values into buckets by frequency',
              'Sort all unique values by frequency',
              'Use a sliding window over the values'
            ],
            correctIndex: 0,
            explanation: 'A size-k min-heap limits selection work to O(u log k), which is attractive when k is small compared with the number of unique values.'
          },
          {
            variantKey: 'linear-buckets',
            problem: 'Top K: Linear-Time Requirement',
            pattern: 'Bucket by Frequency',
            goal: 'Return the k most frequent values in O(n) time, where no frequency can exceed the input length n.',
            example: 'There are n = 50,000 items, and bucket indices from 1 through n are feasible.',
            prompt: 'After counting frequencies, which approach meets the linear-time target?',
            options: [
              'Keep a min-heap of at most k entries',
              'Group values into buckets by frequency',
              'Sort all unique values by frequency',
              'Use a sliding window over the values'
            ],
            correctIndex: 1,
            explanation: 'Bucket by frequency, then scan from the highest frequency downward. Since frequencies are bounded by n, counting, bucketing, and collecting can all take O(n) time, using O(n) extra space.'
          },
          {
            variantKey: 'small-input-sort',
            problem: 'Top K: Simplicity for a Small Input',
            pattern: 'Sort by Frequency',
            goal: 'Return the k most frequent values from a small input, with no strict runtime target.',
            example: 'There are only 20 unique values, and straightforward code is preferred.',
            prompt: 'Which approach is simplest without building a more specialized selector?',
            options: [
              'Keep a min-heap of at most k entries',
              'Group values into buckets by frequency',
              'Sort all unique values by frequency',
              'Use a sliding window over the values'
            ],
            correctIndex: 2,
            explanation: 'Sorting the unique values by frequency is simple and clear for a small input. It is not always asymptotically best, but an optimization is only useful when the input size or runtime requirement calls for it.'
          }
        ]
      },
      {
        id: 'ah-s1-11',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Edge Check: Zero-Sum Blocks',
        pattern: 'Prefix Sum Frequency Counts',
        goal: 'Count non-empty consecutive blocks that sum to k. Here nums = [0, 0] and k = 0.',
        example: 'Matches: first [0], whole [0, 0], last [0] → 3.',
        prompt: 'Which update order counts all three blocks without counting an empty one?',
        options: [
          'Seed freq[0] = 1; add freq[prefix - k] to count, then record the current prefix',
          'Store prefixes in a set so each distinct total is counted once',
          'Record the current prefix before looking up prefix - k',
          'Stop the scan when the running sum reaches k'
        ],
        correctIndex: 0,
        explanation: 'The initial freq[0] = 1 counts a block starting at the first value. Each zero keeps the prefix at 0: the first lookup adds 1 block, and the second adds 2 more. Querying before recording the current prefix avoids counting an empty block.'
      },
      {
        id: 'ah-s1-12',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Edge Check: Product Except Self with Zero',
        pattern: 'Zero Handling · Prefix / Suffix Products',
        goal: 'Each output is the product of every input value except the value at that index.',
        example: 'nums = [1, 0, 3, 4]',
        prompt: 'What should the output be when the input contains exactly one zero?',
        options: [
          '[0, 12, 0, 0]',
          '[0, 0, 0, 0]',
          '[12, 0, 12, 12]',
          '[1, 12, 3, 4]'
        ],
        correctIndex: 0,
        explanation: 'At the zero’s index, multiply the other values: 1 × 3 × 4 = 12. Every other output still includes the zero, so those products are 0. This case also shows why dividing the total product by each value fails.'
      },
      {
        id: 'ah-s1-13',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Complexity Check: Longest Consecutive Sequence',
        pattern: 'Expected HashSet Scan · O(n)',
        goal: 'Insert n values into a HashSet. For each distinct value, extend a sequence only if its predecessor is absent.',
        example: 'The scan has a for-loop and a while-loop, but the while-loop starts only at sequence starts.',
        prompt: 'Say why the nested-looking loops do not multiply their work, then choose the expected time and extra space.',
        options: [
          'O(n) expected time and O(n) extra space',
          'O(n²) time and O(1) extra space',
          'O(n log n) time and O(n) extra space',
          'O(n) time and O(1) extra space'
        ],
        correctIndex: 0,
        explanation: 'HashSet insertion and lookup take expected O(1). The outer scan visits each distinct value, and each sequence is expanded only from its start, so the total while-loop work across the scan is O(n), not O(n²). The set stores up to n values, using O(n) extra space.'
      },
      {
        id: 'ah-s1-14',
        deck: 'arrays',
        stage: 1,
        type: 'mcq',
        transfer: true,
        problem: 'Encode and Decode Strings',
        pattern: 'Length-Prefix Framing',
        goal: 'Serialize strings so decoding can recover each exact value even when a value contains the delimiter character.',
        example: '["neet", "co#de"] → "4#neet5#co#de"',
        prompt: 'Which framing rule lets the decoder safely handle `#` inside a string?',
        options: [
          'Write each string length, a delimiter, then exactly that many characters',
          'Split the encoded text at every `#` and treat each piece as a string',
          'Assume `#` never appears inside an original string',
          'Append the total number of strings only at the end'
        ],
        correctIndex: 0,
        explanation: 'The length tells the decoder exactly how many payload characters to read, so delimiter characters inside a string are ordinary data rather than boundaries.'
      },
      {
        id: 'ah-s1-15',
        deck: 'arrays',
        stage: 1,
        type: 'multi',
        problem: 'Two Sum',
        pattern: 'HashMap Complement Lookup',
        goal: 'Return the indices of two elements at distinct positions in an unsorted array that add to target.',
        example: 'nums = [2, 7, 11, 15], target = 9 → [0, 1]',
        prompt: 'Select all statements that correctly describe the one-pass HashMap approach:',
        options: [
          'Check whether `target - nums[i]` has been seen before storing the current value.',
          'Store each seen value with its index so the earlier index can be returned.',
          'Store the current value before checking its complement to prevent reusing an index.',
          'The input must be sorted before the HashMap approach can work.'
        ],
        correctIndices: [0, 1],
        explanation: 'Check the complement first, then store the current value and index. That preserves the earlier index and prevents one array position from pairing with itself. Sorting is not required for this HashMap approach.'
      },
      {
        id: 'ah-s1-16',
        deck: 'arrays',
        stage: 1,
        type: 'multi',
        problem: 'Choose a Data Structure by Required Information',
        pattern: 'Membership · Frequency · Index',
        goal: 'Match the structure to whether an algorithm needs membership, a count, or an associated index.',
        example: 'A Two Sum scan needs the earlier index; a frequency problem needs the count.',
        prompt: 'Select all accurate pairings of a task with the information its structure must store:',
        options: [
          'Use a HashSet when you only need to test whether a value has appeared.',
          'Use a HashMap<Int, Int> to map each integer to its frequency.',
          'Use a HashMap<Int, Int> to map each seen value to its index for Two Sum.',
          'A HashSet preserves each value’s index so it can be returned later.'
        ],
        correctIndices: [0, 1, 2],
        explanation: 'A set answers membership questions. A map associates each key with the extra information the task needs, such as a frequency or original index.'
      },

      // --- Stage 2: Chain the Blueprint (Medium) ---
      {
        id: 'ah-s2-1',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Longest Consecutive Sequence',
        pattern: 'HashSet Streak Start · Expected O(n)',
        goal: 'Given an unsorted integer array `nums`, return the length of the longest consecutive elements sequence in expected O(n) time.',
        example: 'nums = [100, 4, 200, 1, 3, 2] → 4 (sequence [1, 2, 3, 4])',
        prompt: 'Chain the O(n) algorithm steps in exact execution order:',
        steps: [
          'Initialize `val set = nums.toHashSet()` and `var maxLen = 0`',
          'Iterate through each unique `num` in the `HashSet`',
          'Check `if (num == Int.MIN_VALUE || (num - 1) !in set)` to confirm `num` is the start of a sequence without underflow',
          'For each start, initialize `curr = num` and `streak = 1`',
          'Expand upward with `while (curr != Int.MAX_VALUE && (curr + 1) in set)` incrementing `curr` and `streak`',
          'Update `maxLen = maxOf(maxLen, streak)`'
        ],
        explanation: 'The boundary guards avoid Int overflow. Starting each expansion only where the predecessor is absent makes the total number of HashSet operations O(n); with expected constant-time set operations, the expected runtime is O(n).'
      },
      {
        id: 'ah-s2-2',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Top K Frequent Elements',
        pattern: 'Bucket Sort · O(n)',
        goal: 'Given an integer array `nums` and integer `k`, return the `k` most frequent elements in O(n) time.',
        example: 'nums = [1, 1, 1, 2, 2, 3], k = 2 → [1, 2]',
        prompt: 'Chain the O(n) Bucket Sort blueprint in exact order:',
        steps: [
          'Count frequency of each number in a `HashMap<Int, Int>`',
          'Allocate `buckets = Array<MutableList<Int>>(nums.size + 1) { mutableListOf() }`',
          'Group each `(num, freq)` entry into `buckets[freq].add(num)`',
          'Initialize `res = mutableListOf<Int>()`',
          'Sweep `freq` from `nums.size downTo 1`, collecting numbers until `res.size == k`'
        ],
        explanation: 'Sizing `buckets` to `nums.size + 1` prevents an out-of-bounds crash when every element in `nums` is identical (frequency == `nums.size`).'
      },
      {
        id: 'ah-s2-3',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Product of Array Except Self',
        pattern: 'Two-Pass Prefix/Suffix · O(1) Space',
        goal: 'Compute `result[i]` = product of all elements except `nums[i]` using only the output array (O(1) extra space).',
        example: 'nums = [-1, 1, 0, -3, 3] → [0, 0, 9, 0, 0]',
        prompt: 'Chain the two-pass in-place sweep steps in exact order:',
        steps: [
          'Initialize `result = IntArray(nums.size)` and `var leftProd = 1`',
          'Forward pass (`i in nums.indices`): assign `result[i] = leftProd`, then `leftProd *= nums[i]`',
          'Reset `var rightProd = 1` before starting the reverse sweep',
          'Backward pass (`i in nums.size - 1 downTo 0`): multiply `result[i] *= rightProd`, then `rightProd *= nums[i]`'
        ],
        explanation: 'Writing `result[i]` BEFORE multiplying `leftProd *= nums[i]` excludes `nums[i]` itself, and `*= rightProd` merges suffix products cleanly.'
      },
      {
        id: 'ah-s2-4',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Count Subarrays With Sum K',
        pattern: 'Prefix Sum + Frequency Map',
        goal: 'Count consecutive blocks of neighboring values whose sum equals k, including when values can be negative.',
        example: 'nums = [1, 1, 1], k = 2 → 2 blocks: the first two values and the last two values.',
        prompt: 'Put the steps in order so the method counts blocks starting at the first value as well as later blocks:',
        steps: [
          'Initialize `prefix = 0`, `count = 0`, and `freq = mutableMapOf(0 to 1)`',
          'For each `num`, update `prefix += num`',
          'Add `freq.getOrDefault(prefix - k, 0)` to `count`',
          'Increment the frequency of the current `prefix` in `freq`'
        ],
        explanation: 'Seeding prefix 0 once counts blocks that begin at the first element. Query before recording the current total so the empty range at the current position is not counted as a block.'
      },
      {
        id: 'ah-s2-5',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Group Anagrams With a Canonical Key',
        pattern: 'Normalize → Group',
        goal: 'Group strings that contain the same characters in different orders.',
        example: '["arc", "car", "elbow", "below"] → two groups',
        prompt: 'Order the steps for grouping with a sorted-character key:',
        steps: [
          'Create a map from canonical keys to mutable lists of original strings',
          'For each input string, sort its characters into a stable key',
          'Use `getOrPut(key) { mutableListOf() }` to retrieve or create the group',
          'Append the original string to that group'
        ],
        explanation: 'The canonical key makes anagrams equal by value while the map accumulates the original strings. Sorting each word costs O(k log k); a fixed-alphabet count key can be O(k) when the input alphabet is constrained.'
      },
      {
        id: 'ah-s2-6',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Valid Anagram',
        pattern: 'Frequency Array · O(n)',
        goal: 'Given two lowercase ASCII strings, determine whether they contain the same characters with the same frequencies.',
        example: 's = "anagram", t = "nagaram" → true',
        prompt: 'Chain the frequency-array check in execution order:',
        steps: [
          'If `s.length != t.length`, return `false`; otherwise create `freq = IntArray(26)`',
          'For each character `c` in `s`, increment `freq[c - \'a\']`',
          'For each character `c` in `t`, decrement `freq[c - \'a\']`',
          'If any frequency is nonzero, return `false`',
          'Return `true` when all counts balance'
        ],
        explanation: 'The lowercase ASCII constraint maps each character to one of 26 slots. Equal-length strings are anagrams exactly when each slot returns to zero after adding counts for `s` and subtracting counts for `t`.'
      },
      {
        id: 'ah-s2-7',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Two Sum',
        pattern: 'HashMap Complement Lookup · O(n)',
        goal: 'Return the indices of two elements at distinct positions in an unsorted array that add to `target`.',
        example: 'nums = [2, 7, 11, 15], target = 9 → [0, 1]',
        prompt: 'Chain the one-pass complement lookup, ensuring an element cannot pair with itself:',
        steps: [
          'Initialize a map from seen values to their indices',
          'For each index `i`, compute `complement = target - nums[i]`',
          'If `complement` is already in the map, return its stored index and `i`',
          'Otherwise store `nums[i]` with index `i`',
          'If the scan ends without a match, return an empty `IntArray`'
        ],
        explanation: 'Look up the complement before storing the current value so the same array position cannot be used twice. The map also retains the earlier index needed for the result.'
      },
      {
        id: 'ah-s2-8',
        deck: 'arrays',
        stage: 2,
        type: 'chain',
        problem: 'Encode and Decode Strings',
        pattern: 'Length-Prefix Framing · O(n)',
        goal: 'Decode a payload where each string is stored as its length, a `#`, then exactly that many characters.',
        example: '"4#neet5#co#de" → ["neet", "co#de"]',
        prompt: 'Order the decoder steps so payload delimiters are not mistaken for string boundaries:',
        steps: [
          'Initialize an empty result list and `i = 0`',
          'While `i < str.length`, find the next `#` starting from `i`',
          'Parse the length from `str.substring(i, hashIdx)`',
          'Read exactly `len` characters after `#` and append that word to the result',
          'Advance `i` to `hashIdx + 1 + len`',
          'Return the decoded list after the scan'
        ],
        explanation: 'The cursor advances by the delimiter plus the declared payload length. Searching for the next separator only begins at the next length header, so `#` characters inside the payload are harmless.'
      },

      // --- Stage 3: Write Kotlin syntax (Hard / No-Compiler Boss) ---
      {
        id: 'ah-s3-1',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Encode and Decode Strings',
        pattern: 'Length-Prefix Framing · O(n)',
        goal: 'Decode a single length-prefixed payload string back into its original list of strings, safely handling `#` characters inside words.',
        example: 'str = "4#neet5#co#de" → ["neet", "co#de"]',
        prompt: 'Type the exact Kotlin expression to locate the next `#` delimiter starting from pointer `i`:',
        codeTemplate: 'fun decode(str: String): List<String> {\n    val res = mutableListOf<String>()\n    var i = 0\n    while (i < str.length) {\n        val hashIdx = ___\n        val len = str.substring(i, hashIdx).toInt()\n        ...\n    }\n    return res\n}',
        answers: ["str.indexOf('#', i)", 'str.indexOf("#", i)'],
        hint: 'Pass `i` as the second parameter (`startIndex`) to `str.indexOf(...)`.',
        explanation: 'Calling `str.indexOf(\'#\')` without `i` always finds the first `#` at index 1! Passing `i` starts the search at the current length header.'
      },
      {
        id: 'ah-s3-2',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Encode and Decode Strings',
        pattern: 'Length-Prefix Framing · Pointer Advance',
        goal: 'Advance pointer `i` past the `#` delimiter and the decoded word of length `len` so the next iteration reads the next length header.',
        example: 'i = 0, hashIdx = 1, len = 4 ("4#neet...") → next i = 6',
        prompt: 'Type the exact expression assigned to `i` after adding `word` to `res`:',
        codeTemplate: 'val word = str.substring(hashIdx + 1, hashIdx + 1 + len)\nres.add(word)\ni = ___',
        answers: ['hashIdx + 1 + len', 'hashIdx + len + 1'],
        hint: 'Start at `hashIdx`, skip 1 char for `#`, and skip `len` chars for `word`.',
        explanation: 'If you forget `+ 1`, `i` lands on the last character of `word` instead of the next integer prefix, crashing `.toInt()`.'
      },
      {
        id: 'ah-s3-3',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Product of Array Except Self',
        pattern: 'Reverse Range Iteration',
        goal: 'Iterate index `i` backward from the last element of `nums` down to `0` inclusive.',
        example: 'nums.size = 4 → i visits 3, 2, 1, 0',
        prompt: 'Type the exact Kotlin reverse range expression inside `for (i in ___)`:',
        codeTemplate: 'var rightProd = 1\nfor (i in ___) {\n    result[i] *= rightProd\n    rightProd *= nums[i]\n}',
        answers: ['nums.size - 1 downTo 0'],
        hint: 'Use `.size - 1`, the keyword `downTo`, and `0`.',
        explanation: 'Kotlin uses `nums.size - 1 downTo 0` for inclusive reverse indexing. Using `nums.size downTo 0` causes an immediate out-of-bounds crash.'
      },
      {
        id: 'ah-s3-4',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Top K Frequent Elements',
        pattern: 'Null-Safe HashMap Increment',
        goal: 'Increment the frequency count for `num` in `freqMap` using a single null-safe Kotlin call.',
        example: 'freqMap = {1=2}, num = 1 → freqMap[1] becomes 3',
        prompt: 'Type the exact Kotlin expression to read `num`’s current count (defaulting to `0` if absent):',
        codeTemplate: 'val freqMap = hashMapOf<Int, Int>()\nfor (num in nums) {\n    freqMap[num] = ___ + 1\n}',
        answers: ['freqMap.getOrDefault(num, 0)'],
        hint: 'Use `getOrDefault(key, defaultValue)` on `freqMap`.',
        explanation: '`freqMap.getOrDefault(num, 0)` returns a non-nullable `Int`, keeping no-compiler arithmetic completely type-safe.'
      },
      {
        id: 'ah-s3-5',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Count Subarrays With Sum K',
        pattern: 'Prefix-Sum Update',
        goal: 'Maintain the running prefix total while scanning `nums`.',
        example: 'prefix = 3, num = -2 → prefix = 1',
        prompt: 'Type the Kotlin update for `prefix` after reading `num`:',
        codeTemplate: 'var prefix = 0\nfor (num in nums) {\n    ___\n}',
        answers: ['prefix += num', 'prefix = prefix + num'],
        hint: 'The running total changes each iteration, so it must be mutable.',
        explanation: 'A prefix sum is the running total through the current position. It must be a `var` because each input value updates it.'
      },
      {
        id: 'ah-s3-6',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Count Subarrays With Sum K',
        pattern: 'Prefix Difference Lookup',
        goal: 'At each position, find how many earlier running totals equal the current total minus k; each match starts a consecutive block ending here.',
        example: 'prefix = 7, k = 3 → look up prior prefix 4',
        prompt: 'Type the null-safe map lookup for earlier totals equal to `prefix - k`:',
        codeTemplate: 'count += ___',
        answers: ['freq.getOrDefault(prefix - k, 0)'],
        hint: 'A matching earlier prefix equals current `prefix - k`.',
        explanation: 'If an earlier running total is `prefix - k`, the values after that position through the current one add up to k. The map stores how often each total appeared; `getOrDefault` returns 0 when there are no matches.'
      },
      {
        id: 'ah-s3-7',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Group Anagrams With a Canonical Key',
        pattern: 'Kotlin Map Grouping',
        goal: 'Append `str` to the mutable group associated with its precomputed canonical `key`.',
        example: 'key = "acr"; str = "car" → append to the "arc"/"car" group',
        prompt: 'Type the Kotlin expression that creates the group if needed, then appends `str`:',
        codeTemplate: 'groups.___',
        answers: [
          'getOrPut(key) { mutableListOf() }.add(str)',
          'getOrPut(key) { mutableListOf<String>() }.add(str)'
        ],
        hint: 'Use `getOrPut` with a mutable-list default, then call `.add(str)`.',
        explanation: '`getOrPut` returns the existing list or stores a new one, so `.add(str)` works for both the first and later members of a group.'
      },
      {
        id: 'ah-s3-8',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Valid Anagram',
        pattern: 'Character-to-Frequency Index',
        goal: 'Increment the frequency slot for lowercase character `c` in a 26-element array.',
        example: "c = 'b' → update slot 1",
        prompt: 'Type the Kotlin expression that maps `c` to its zero-based alphabet index and increments that count:',
        codeTemplate: 'val freq = IntArray(26)\n___',
        answers: ["freq[c - 'a']++"],
        hint: 'Subtract the character code for lowercase `a` to map `a` to index 0.',
        explanation: 'For lowercase ASCII, `c - \'a\'` produces an index from 0 through 25, so the frequency array can be updated directly.'
      },
      {
        id: 'ah-s3-9',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Product of Array Except Self',
        pattern: 'Prefix Product Write',
        goal: 'Store the product of values strictly before index `i` in the output array.',
        example: 'At `i = 2`, store `nums[0] * nums[1]`, not a product including `nums[2]`.',
        prompt: 'Type the forward-pass assignment before multiplying `leftProd` by `nums[i]`:',
        codeTemplate: 'var leftProd = 1\nfor (i in nums.indices) {\n    ___\n    leftProd *= nums[i]\n}',
        answers: ['result[i] = leftProd'],
        hint: 'Write the current product first; update it with `nums[i]` only afterward.',
        explanation: 'The assignment must happen before `leftProd *= nums[i]` so the result excludes the value at the current index.'
      },
      {
        id: 'ah-s3-10',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Count Subarrays With Sum K',
        pattern: 'Prefix Frequency Update',
        goal: 'Record that the current prefix total has appeared one more time.',
        example: 'freq[4] = 2, prefix = 4 → freq[4] becomes 3',
        prompt: 'Type the Kotlin map update that initializes a missing prefix count to zero:',
        codeTemplate: 'freq[prefix] = ___',
        answers: ['freq.getOrDefault(prefix, 0) + 1'],
        hint: 'Read the old count with a zero default, then add one.',
        explanation: 'The current prefix must be recorded after querying `prefix - k`; `getOrDefault` handles the first occurrence without nullable arithmetic.'
      },
      {
        id: 'ah-s3-11',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Longest Consecutive Sequence',
        pattern: 'Sequence Start Check',
        goal: 'Recognize that `num` starts a run only when its predecessor is absent from `set`.',
        example: 'set = {1, 2, 3}; only 1 is a start',
        prompt: 'Type the Kotlin condition that skips values which have a predecessor:',
        codeTemplate: 'for (num in set) {\n    if (___) {\n        // count this run\n    }\n}',
        answers: ['num == Int.MIN_VALUE || num - 1 !in set'],
        hint: 'Treat `Int.MIN_VALUE` as a start before checking `num - 1`, which would overflow.',
        explanation: 'The explicit minimum-value guard prevents underflow. Starting a scan only where the predecessor is absent prevents repeatedly walking the same consecutive run.'
      },
      {
        id: 'ah-s3-12',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Group Anagrams With a Canonical Key',
        pattern: 'Sorted-Character Key',
        goal: 'Create a stable string key by sorting the characters in `str`.',
        example: '"car" and "arc" both produce "acr"',
        prompt: 'Type a Kotlin expression that sorts the characters and joins them into a string:',
        codeTemplate: 'val key = ___',
        answers: [
          'str.toCharArray().sorted().joinToString("")',
          'str.toList().sorted().joinToString("")'
        ],
        hint: 'Sort the characters, then join them with an empty separator.',
        explanation: 'Sorting gives anagrams the same immutable, value-based key, unlike using a newly allocated array directly as a map key.'
      },
      {
        id: 'ah-s3-13',
        deck: 'arrays',
        stage: 3,
        type: 'syntax',
        problem: 'Two Sum',
        pattern: 'Complement-to-Index Lookup',
        goal: 'Return the earlier index and current index when the needed complement has already been seen.',
        example: 'target = 9, current value = 7, seen[2] = 0 → return [0, 1]',
        prompt: 'Type the Kotlin condition and return that checks the complement before storing the current value:',
        codeTemplate: 'val complement = target - nums[i]\n___',
        answers: ['if (complement in seen) return intArrayOf(seen.getValue(complement), i)'],
        hint: 'Check map membership first, then retrieve the stored index with `getValue`.',
        explanation: 'Looking up before insertion guarantees the two returned indices are distinct. The map stores each earlier value with its original index.'
      },

      // =======================================================================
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
          'Whenever `have[c] == 0` for any character `c`',
          'Every time `left` increments by 1',
          'Whenever `c in need`, even if `have[c] >= need[c]`'
        ],
        correctIndex: 0,
        explanation: 'If `have` had extra copies of `c` (`have[c] > need[c]`), removing one still keeps `have[c] >= need[c]`. `formed` only drops once `have[c]` falls strictly below `need[c]`.'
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
        prompt: 'Explain why the inner shrink loop is still linear, then choose expected time and extra space for arbitrary characters.',
        options: [
          'O(|s| + |t|) time and O(|s| + |t|) extra space',
          'O(|s| × |t|) time and O(1) extra space',
          'O(|s|²) time and O(|t|) extra space',
          'O(|s| + |t|) time and O(1) extra space'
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
          'Sort `nums` in-place (`nums.sort()`) and initialize `result = mutableListOf<List<Int>>()`',
          'For each `i` in `0 until nums.size - 2`, skip if `i > 0 && nums[i] == nums[i - 1]`',
          'Initialize `var left = i + 1` and `var right = nums.size - 1`',
          'While `left < right`, compute `sum = nums[i] + nums[left] + nums[right]`',
          'If `sum < 0`, increment `left`; if `sum > 0`, decrement `right`',
          'If `sum == 0`, add the triplet, move both pointers inward, and skip adjacent duplicates on each side',
          'After all anchors are processed, return the result triplets'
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
          'Initialize `var left = 0`, `var maxLen = 0`, and `val seen = hashSetOf<Char>()`',
          'Expand `right` across `s.indices`',
          'While `s[right] in seen`, remove `s[left]` from `seen` and increment `left++`',
          'Insert `s[right]` into `seen` and update `maxLen = maxOf(maxLen, right - left + 1)`'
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
          'If `t.isEmpty()`, return `""` immediately',
          'Build the `need` frequency map by counting each character in `t`; set `required = need.size`',
          'Initialize an empty `have` frequency map, `formed = 0`, `left = 0`, `minLen = Int.MAX_VALUE`, and `bestStart = -1`',
          'For each `right` in `s.indices`, let `c = s[right]` and increment `have[c]` with `have.getOrDefault(c, 0) + 1`; if `c` is needed and its count reaches `need[c]`, increment `formed`',
          'While `formed == required`, record the current window if `right - left + 1 < minLen`, updating `minLen` and `bestStart`',
          'Let `c = s[left]`; before removing it, if `c` is needed and `have[c] == need[c]`, decrement `formed`; then decrement `have[c]` and increment `left`',
          'After the scan, return `""` if `bestStart == -1`; otherwise return `s.substring(bestStart, bestStart + minLen)`'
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
          'Compute `windowSum` from the first k values',
          'Set `maxSum = windowSum`',
          'For each `right` from `k` to the last index, update `windowSum += nums[right] - nums[right - k]`',
          'Update `maxSum` after each slide'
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
          'Initialize `slow` and `fast` at the list head',
          'While `fast` and `fast.next` exist, move `slow` one link and `fast` two links',
          'After each move, compare node references; if `slow === fast`, return `true`',
          'If the loop ends because `fast` or `fast.next` is null, return `false`'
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
        prompt: 'Chain the two-pointer scan, including why the shorter line moves:',
        steps: [
          'Initialize `var left = 0`, `var right = height.lastIndex`, and `var maxArea = 0`',
          'While `left < right`, compute `minOf(height[left], height[right]) * (right - left)` and update `maxArea`',
          'Move the pointer at the shorter line inward; when heights are equal, either pointer may move',
          'Return `maxArea` after the pointers meet'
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
          'Initialize `var left = 0` and `var right = s.lastIndex`',
          'While `left < right`, move `left` past non-alphanumeric characters',
          'While `left < right`, move `right` past non-alphanumeric characters',
          'If the lowercase characters differ, return `false`; otherwise move both pointers inward',
          'Return `true` when the pointers meet or cross'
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
          'If `nums` is empty, return `0`; otherwise initialize `var write = 1`',
          'Scan `read` from index `1` through the end',
          'When `nums[read] != nums[write - 1]`, copy it to `nums[write]` and increment `write`',
          'Return `write` as the length of the unique prefix'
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
        goal: 'Detect whether removing `s[left]` will make a required character fall below its needed count.',
        example: 'need[A] = 2, have[A] = 2 → removing A makes the window invalid',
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
        answers: ['!s[left].isLetterOrDigit()'],
        hint: 'Use Kotlin’s `Char.isLetterOrDigit()` and negate the result.',
        explanation: 'The boundary check keeps the pointer in range, and `isLetterOrDigit()` matches the problem definition for characters to compare.'
      }
    ];

    const LESSON_PATHS = [
      {
        id: 'array-encode-decode',
        deck: 'arrays',
        title: 'Encode and Decode Strings',
        stages: [
          [{ id: 'ah-s1-14' }],
          [{ id: 'ah-s2-8' }],
          [{ id: 'ah-s3-1' }, { id: 'ah-s3-2' }]
        ]
      },
      {
        id: 'array-valid-anagram',
        deck: 'arrays',
        title: 'Valid Anagram',
        stages: [[{ id: 'ah-s1-1' }], [{ id: 'ah-s2-6' }], [{ id: 'ah-s3-8' }]]
      },
      {
        id: 'array-two-sum',
        deck: 'arrays',
        title: 'Two Sum',
        stages: [[{ id: 'ah-s1-4' }, { id: 'ah-s1-6' }, { id: 'ah-s1-15' }, { id: 'ah-s1-16' }], [{ id: 'ah-s2-7' }], [{ id: 'ah-s3-13' }]]
      },
      {
        id: 'array-group-anagrams',
        deck: 'arrays',
        title: 'Group Anagrams',
        stages: [
          [{ id: 'ah-s1-2' }, { id: 'ah-s1-8' }],
          [{ id: 'ah-s2-5' }],
          [{ id: 'ah-s3-7' }, { id: 'ah-s3-12' }]
        ]
      },
      {
        id: 'array-product-except-self',
        deck: 'arrays',
        title: 'Product of Array Except Self',
        stages: [
          [{ id: 'ah-s1-3' }, { id: 'ah-s1-12' }],
          [{ id: 'ah-s2-3' }],
          [{ id: 'ah-s3-3' }, { id: 'ah-s3-9' }]
        ]
      },
      {
        id: 'array-top-k',
        deck: 'arrays',
        title: 'Top K Frequent Elements',
        stages: [
          [{ id: 'ah-s1-10', variantKey: 'linear-buckets' }],
          [{ id: 'ah-s2-2' }],
          [{ id: 'ah-s3-4' }]
        ]
      },
      {
        id: 'array-subarray-sum',
        deck: 'arrays',
        title: 'Count Subarrays With Sum K',
        stages: [
          [{ id: 'ah-s1-7' }, { id: 'ah-s1-11' }],
          [{ id: 'ah-s2-4' }],
          [{ id: 'ah-s3-5' }, { id: 'ah-s3-6' }, { id: 'ah-s3-10' }]
        ]
      },
      {
        id: 'array-longest-consecutive',
        deck: 'arrays',
        title: 'Longest Consecutive Sequence',
        stages: [[{ id: 'ah-s1-13' }], [{ id: 'ah-s2-1' }], [{ id: 'ah-s3-11' }]]
      },
      {
        id: 'two-pointer-three-sum',
        deck: 'twopointers',
        title: '3Sum',
        stages: [
          [{ id: 'tp-s1-4' }, { id: 'tp-s1-14' }],
          [{ id: 'tp-s2-1' }],
          [{ id: 'tp-s3-10' }, { id: 'tp-s3-11' }]
        ]
      },
      {
        id: 'two-pointer-valid-palindrome',
        deck: 'twopointers',
        title: 'Valid Palindrome',
        stages: [
          [{ id: 'tp-s1-1' }, { id: 'tp-s1-12' }],
          [{ id: 'tp-s2-7' }],
          [{ id: 'tp-s3-3' }, { id: 'tp-s3-12' }]
        ]
      },
      {
        id: 'two-pointer-container-water',
        deck: 'twopointers',
        title: 'Container With Most Water',
        stages: [[{ id: 'tp-s1-2' }], [{ id: 'tp-s2-6' }], [{ id: 'tp-s3-2' }]]
      },
      {
        id: 'two-pointer-min-window',
        deck: 'twopointers',
        title: 'Minimum Window Substring',
        stages: [
          [{ id: 'tp-s1-3' }, { id: 'tp-s1-11' }, { id: 'tp-s1-13' }, { id: 'tp-s1-15' }, { id: 'tp-s1-16' }],
          [{ id: 'tp-s2-3' }],
          [{ id: 'tp-s3-7' }, { id: 'tp-s3-8' }]
        ]
      },
      {
        id: 'two-pointer-longest-substring',
        deck: 'twopointers',
        title: 'Longest Substring Without Repeating Characters',
        stages: [
          [
            { id: 'tp-s1-5' },
            { id: 'tp-s1-10', variantKey: 'distinct-substring' }
          ],
          [{ id: 'tp-s2-2' }],
          [{ id: 'tp-s3-1' }, { id: 'tp-s3-9' }]
        ]
      },
      {
        id: 'two-pointer-fixed-window',
        deck: 'twopointers',
        title: 'Maximum Sum of a Fixed-Length Window',
        stages: [
          [{ id: 'tp-s1-6' }, { id: 'tp-s1-10', variantKey: 'fixed-length-window' }],
          [{ id: 'tp-s2-4' }],
          [{ id: 'tp-s3-4' }]
        ]
      },
      {
        id: 'two-pointer-cycle-detection',
        deck: 'twopointers',
        title: 'Detect a Cycle in a Linked List',
        stages: [[{ id: 'tp-s1-8' }], [{ id: 'tp-s2-5' }], [{ id: 'tp-s3-5' }]]
      },
      {
        id: 'two-pointer-remove-duplicates',
        deck: 'twopointers',
        title: 'Remove Duplicates From a Sorted Array',
        stages: [[{ id: 'tp-s1-7' }], [{ id: 'tp-s2-8' }], [{ id: 'tp-s3-6' }]]
      }
    ];

    const DECK_META = [
      {
        id: 'arrays',
        title: 'Arrays & Hashing + Kotlin',
        subtitle: 'Frequency counting, prefix-sum edge cases, products, complexity, and Top K trade-offs',
        icon: '🧩',
        accent: 'border-duo-green/50 hover:border-duo-green',
        badgeColor: 'text-duo-green bg-duo-green/15'
      },
      {
        id: 'twopointers',
        title: 'Two Pointers & Sliding Window',
        subtitle: 'Sorted two pointers, sliding windows, edge cases, complexity, and cycle detection',
        icon: '🎯',
        accent: 'border-duo-purple/50 hover:border-duo-purple',
        badgeColor: 'text-duo-purple bg-duo-purple/15'
      },
      {
        id: 'warmup',
        title: '6-Card Cold-Recall Sprint',
        subtitle: 'One linked concept from each topic: choose the pattern, chain the steps, then type Kotlin syntax',
        icon: '⚡',
        accent: 'border-duo-amber/50 hover:border-duo-amber',
        badgeColor: 'text-duo-amber bg-duo-amber/15'
      },
      {
        id: 'missed',
        title: 'Missed / Gotchas Queue',
        subtitle: 'Persistent cross-session slips with miss counts—drill & mark mastered',
        icon: '🔁',
        accent: 'border-duo-red/50 hover:border-duo-red',
        badgeColor: 'text-duo-red bg-duo-red/15'
      }
    ];
