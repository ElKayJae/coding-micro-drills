// Links topic drills into staged lessons.
const TOPIC_LESSON_PATHS = [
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
      },
      {
        id: 'stack-valid-parentheses',
        deck: 'stackbinary',
        title: 'Valid Parentheses',
        stages: [[{ id: 'sb-s1-valid-parentheses' }], [{ id: 'sb-s2-valid-parentheses' }], [{ id: 'sb-s3-valid-parentheses' }]]
      },
      {
        id: 'stack-min-stack',
        deck: 'stackbinary',
        title: 'Min Stack',
        stages: [[{ id: 'sb-s1-min-stack' }], [{ id: 'sb-s2-min-stack' }], [{ id: 'sb-s3-min-stack' }]]
      },
      {
        id: 'stack-rpn',
        deck: 'stackbinary',
        title: 'Evaluate Reverse Polish Notation',
        stages: [[{ id: 'sb-s1-rpn' }], [{ id: 'sb-s2-rpn' }], [{ id: 'sb-s3-rpn' }]]
      },
      {
        id: 'stack-daily-temperatures',
        deck: 'stackbinary',
        title: 'Daily Temperatures',
        stages: [[{ id: 'sb-s1-daily-temperatures' }], [{ id: 'sb-s2-daily-temperatures' }], [{ id: 'sb-s3-daily-temperatures' }]]
      },
      {
        id: 'stack-daily-temperatures-reverse',
        deck: 'stackbinary',
        title: 'Daily Temperatures · Right-to-Left Variant',
        stages: [
          [{ id: 'sb-s1-daily-temperatures', variantKey: 'right-to-left' }],
          [{ id: 'sb-s2-daily-temperatures', variantKey: 'right-to-left' }],
          [{ id: 'sb-s3-daily-temperatures', variantKey: 'right-to-left' }]
        ]
      },
      {
        id: 'binary-search',
        deck: 'stackbinary',
        title: 'Binary Search',
        stages: [[{ id: 'sb-s1-binary-search' }], [{ id: 'sb-s2-binary-search' }], [{ id: 'sb-s3-binary-search' }]]
      },
      {
        id: 'binary-search-rotated',
        deck: 'stackbinary',
        title: 'Search in Rotated Sorted Array',
        stages: [[{ id: 'sb-s1-rotated-search' }], [{ id: 'sb-s2-rotated-search' }], [{ id: 'sb-s3-rotated-search' }]]
      },
      {
        id: 'binary-search-find-min',
        deck: 'stackbinary',
        title: 'Find Minimum in Rotated Sorted Array',
        stages: [[{ id: 'sb-s1-find-min-rotated' }], [{ id: 'sb-s2-find-min-rotated' }], [{ id: 'sb-s3-find-min-rotated' }]]
      },
      {
        id: 'linked-list-reverse',
        deck: 'linkedlist',
        title: 'Reverse Linked List',
        stages: [[{ id: 'll-s1-reverse-list' }], [{ id: 'll-s2-reverse-list' }], [{ id: 'll-s3-reverse-list' }]]
      },
      {
        id: 'linked-list-reorder',
        deck: 'linkedlist',
        title: 'Reorder List',
        stages: [[{ id: 'll-s1-reorder-list' }], [{ id: 'll-s2-reorder-list' }], [{ id: 'll-s3-reorder-list' }]]
      },
      {
        id: 'linked-list-merge-two-sorted',
        deck: 'linkedlist',
        title: 'Merge Two Sorted Lists',
        stages: [[{ id: 'll-s1-merge-two-sorted-lists' }], [{ id: 'll-s2-merge-two-sorted-lists' }], [{ id: 'll-s3-merge-two-sorted-lists' }]]
      },
      {
        id: 'linked-list-remove-nth-from-end',
        deck: 'linkedlist',
        title: 'Remove Nth Node From End of List',
        stages: [[{ id: 'll-s1-remove-nth-from-end' }], [{ id: 'll-s2-remove-nth-from-end' }], [{ id: 'll-s3-remove-nth-from-end' }]]
      },
      {
        id: 'linked-list-add-two-numbers',
        deck: 'linkedlist',
        title: 'Add Two Numbers',
        stages: [[{ id: 'll-s1-add-two-numbers' }], [{ id: 'll-s2-add-two-numbers' }], [{ id: 'll-s3-add-two-numbers' }]]
      },
      {
        id: 'bit-hamming-weight',
        deck: 'bitmanipulation',
        title: 'Number of 1 Bits',
        stages: [[{ id: 'bm-s1-hamming-weight' }], [{ id: 'bm-s2-hamming-weight' }], [{ id: 'bm-s3-hamming-weight' }]]
      },
      {
        id: 'bit-hamming-weight-unsigned-shift',
        deck: 'bitmanipulation',
        title: 'Number of 1 Bits · Unsigned-Shift Variant',
        stages: [[{ id: 'bm-s1-hamming-weight-unsigned-shift' }], [{ id: 'bm-s2-hamming-weight-unsigned-shift' }], [{ id: 'bm-s3-hamming-weight-unsigned-shift' }]]
      },
      {
        id: 'bit-hamming-weight-kernighan',
        deck: 'bitmanipulation',
        title: 'Number of 1 Bits · Clear-Set-Bits Variant',
        stages: [[{ id: 'bm-s1-hamming-weight-kernighan' }], [{ id: 'bm-s2-hamming-weight-kernighan' }], [{ id: 'bm-s3-hamming-weight-kernighan' }]]
      }
    ];
