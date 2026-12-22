// Arrays & Hashing drills.
const ARRAY_DRILLS = [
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
        prompt: 'Spot the two no-compiler Kotlin errors in this starter guard and frequency-array setup:',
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
          'Kotlin arrays compare by reference (`===`), so separately created arrays with identical counts are not equal map keys',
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
        prompt: 'Which statement correctly explains the total loop work and gives the expected time and extra space?',
        options: [
          'Each run is expanded only from its start, so total HashSet work is expected O(n) and extra space is O(n).',
          'Each outer-loop value starts a full scan, so time is O(n²) and extra space is O(1).',
          'The set must be sorted before scanning, so time is O(n log n) and extra space is O(n).',
          'The while-loop work is O(n), but the HashSet uses O(1) extra space.'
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
        prompt: 'Chain the expected O(n) algorithm steps in exact execution order:',
        steps: [
          'Build a set of distinct values and initialize the best length',
          'Visit each distinct value as a possible sequence start',
          'Start a scan only when the predecessor is absent, guarding against underflow',
          'Initialize the current value and the run length',
          'Extend upward while the next value exists, guarding against overflow',
          'Update the best length with the completed run'
        ],
        stepCode: [
          'val set = nums.toHashSet()\nvar maxLen = 0',
          'for (num in set) {',
          'if (num == Int.MIN_VALUE || num - 1 !in set) {',
          'var curr = num\nvar streak = 1',
          'while (curr != Int.MAX_VALUE && curr + 1 in set) {\n    curr++\n    streak++\n}',
          'maxLen = maxOf(maxLen, streak)\n    }\n}'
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
          'Count how often each distinct number appears',
          'Create one bucket for each possible frequency',
          'Place each number in the bucket matching its frequency',
          'Create an empty result list',
          'Collect from highest frequency downward until k values are selected'
        ],
        stepCode: [
          'val freq = hashMapOf<Int, Int>()\nfor (num in nums) {\n    freq[num] = freq.getOrDefault(num, 0) + 1\n}',
          'val buckets = Array(nums.size + 1) { mutableListOf<Int>() }',
          'for ((num, count) in freq) {\n    buckets[count].add(num)\n}',
          'val result = mutableListOf<Int>()',
          'for (count in nums.size downTo 1) {\n    for (num in buckets[count]) {\n        result.add(num)\n        if (result.size == k) return result\n    }\n}\nreturn result'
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
          'Create the output array and initialize the running prefix product',
          'Sweep left to right, saving the prefix before including the current value',
          'Reset the running product before the reverse sweep',
          'Sweep right to left, combine each saved prefix with the suffix, then extend the suffix'
        ],
        stepCode: [
          'val result = IntArray(nums.size)\nvar leftProd = 1',
          'for (i in nums.indices) {\n    result[i] = leftProd\n    leftProd *= nums[i]\n}',
          'var rightProd = 1',
          'for (i in nums.size - 1 downTo 0) {\n    result[i] *= rightProd\n    rightProd *= nums[i]\n}\nreturn result'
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
          'Initialize the running prefix, result count, and a frequency map seeded with the empty prefix',
          'Extend the running prefix with the next number',
          'Count earlier prefixes that would make the current range sum to k',
          'Record the current prefix for later ranges'
        ],
        stepCode: [
          'val freq = mutableMapOf(0 to 1)\nvar prefix = 0\nvar count = 0',
          'for (num in nums) {\n    prefix += num',
          'count += freq.getOrDefault(prefix - k, 0)',
          'freq[prefix] = freq.getOrDefault(prefix, 0) + 1\n}\nreturn count'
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
          'Create a map from canonical keys to groups of original strings',
          'For each string, sort its characters to create a canonical key',
          'Retrieve the matching group or create it if this key is new',
          'Add the original string to its group'
        ],
        stepCode: [
          'val groups = mutableMapOf<String, MutableList<String>>()',
          'for (str in strs) {\n    val key = str.toCharArray().sorted().joinToString("")',
          'val group = groups.getOrPut(key) { mutableListOf() }',
          'group.add(str)\n}\nreturn groups.values.toList()'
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
        prompt: 'Order the check: return `false` as soon as a count is nonzero, and return `true` only after all 26 counts are zero.',
        steps: [
          'Reject different-length strings; otherwise create 26 character counters',
          'Increment the counter for each character in the first string',
          'Decrement the counter for each character in the second string',
          'Check every counter and reject if any is nonzero',
          'Accept only after all counters are zero'
        ],
        stepCode: [
          'if (s.length != t.length) return false\nval freq = IntArray(26)',
          'for (c in s) freq[c - \'a\']++',
          'for (c in t) freq[c - \'a\']--',
          'for (count in freq) {\n    if (count != 0) return false\n}',
          'return true'
        ],
        explanation: 'The lowercase ASCII constraint maps each character to one of 26 slots. The scan must check every slot: a nonzero count means the strings differ, and you can return true only after all 26 counts are zero.'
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
          'Create a map for values already visited and their indices',
          'For each position, calculate the value needed to reach the target',
          'If that value was seen earlier, return both indices',
          'Otherwise record the current value and its index',
          'Return an empty result if the scan finds no pair'
        ],
        stepCode: [
          'val seen = hashMapOf<Int, Int>()',
          'for (i in nums.indices) {\n    val complement = target - nums[i]',
          'val previousIndex = seen[complement]\nif (previousIndex != null) return intArrayOf(previousIndex, i)',
          'seen[nums[i]] = i',
          '}\nreturn intArrayOf()'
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
          'Create an empty result list and start the cursor at the first character',
          'While the cursor is before the end of the encoded string, find the next length delimiter starting there',
          'Parse the length written before the delimiter',
          'Read exactly that many payload characters and append the decoded string',
          'Move the cursor past the delimiter and payload',
          'Return all decoded strings after the scan'
        ],
        stepCode: [
          'val result = mutableListOf<String>()\nvar i = 0',
          'while (i < str.length) {\n    val hashIdx = str.indexOf(\'#\', i)',
          'val len = str.substring(i, hashIdx).toInt()',
          'val strStart = hashIdx + 1\nresult.add(str.substring(strStart, strStart + len))',
          'i = strStart + len',
          '}\nreturn result'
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
        codeTemplate: 'val strStart = hashIdx + 1\nval word = str.substring(strStart, strStart + len)\nres.add(word)\ni = ___',
        answers: ['strStart + len'],
        hint: 'You already computed the first payload index in `strStart`; add the payload length to get the next header.',
        explanation: '`strStart` points just after `#`, so `strStart + len` is the index immediately after the payload and the start of the next length header.'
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
        goal: 'Inside a loop over a lowercase English ASCII string `s`, increment the frequency slot for the current character `c` in a 26-element array.',
        example: "When `c = 'b'`, `'b' - 'a'` is 1, so increment `freq[1]` (`a` is index 0, `b` is index 1).",
        prompt: 'Complete the loop body that maps the current character `c` to its zero-based alphabet index and increments that count:',
        codeTemplate: 'val freq = IntArray(26)\nfor (c in s) {\n    ___\n}',
        answers: ["freq[c - 'a']++", "freq[c - 'a'] += 1"],
        preferredAnswer: "freq[c - 'a']++",
        hint: 'Subtract the character code for lowercase `a` to map `a` to index 0.',
        explanation: 'Here `c` is the current lowercase `Char` from `s`. Character subtraction gives the offset from `a`: for `c = \'b\'`, `c - \'a\'` is 1, so `freq[c - \'a\']++` increments the slot for `b`.'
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
        goal: 'Recognize a sequence start without underflowing when `num` is `Int.MIN_VALUE`.',
        example: 'set = {1, 2, 3}; only 1 is a start',
        prompt: 'Type a Kotlin condition that identifies `num` as a sequence start, treating `Int.MIN_VALUE` safely:',
        codeTemplate: 'for (num in set) {\n    if (___) {\n        // count this run\n    }\n}',
        answers: [
          'num == Int.MIN_VALUE || num - 1 !in set',
          'num == Int.MIN_VALUE || (num - 1) !in set',
          'num == Int.MIN_VALUE || !set.contains(num - 1)'
        ],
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
        codeTemplate: 'val seen = mutableMapOf<Int, Int>() // value -> earlier index\nfor (i in nums.indices) {\n    val complement = target - nums[i]\n    ___\n    seen[nums[i]] = i\n}',
        answers: ['if (complement in seen) return intArrayOf(seen.getValue(complement), i)'],
        hint: 'Check map membership first, then retrieve the stored index with `getValue`.',
        explanation: 'Looking up before insertion guarantees the two returned indices are distinct. The map stores each earlier value with its original index.'
      },

      // =======================================================================
    ];
