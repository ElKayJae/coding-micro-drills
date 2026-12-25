// Shared metadata and assembly for the topic question banks.
const DRILLS = [...ARRAY_DRILLS, ...TWO_POINTER_DRILLS, ...STACK_BINARY_DRILLS, ...LINKED_LIST_DRILLS, ...BIT_MANIPULATION_DRILLS];
const LESSON_PATHS = TOPIC_LESSON_PATHS;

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
        id: 'stackbinary',
        title: 'Stacks & Binary Search',
        subtitle: 'Bracket matching, stack design, monotonic stacks, and binary-search boundaries',
        icon: '📚',
        accent: 'border-duo-blue/50 hover:border-duo-blue',
        badgeColor: 'text-duo-blue bg-duo-blue/15'
      },
      {
        id: 'warmup',
        title: 'Daily Covered-Question Sprint',
        subtitle: 'Two covered lessons: choose the pattern, chain the steps, then type Kotlin syntax',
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
      },
      {
        id: 'linkedlist',
        title: 'Linked List & Pointers',
        subtitle: 'Pointer manipulation with null guards and iteration, reversing a singly linked list',
        icon: '🔗',
        accent: 'border-duo-purple/50 hover:border-duo-purple',
        badgeColor: 'text-duo-purple bg-duo-purple/15'
      },
      {
        id: 'bitmanipulation',
        title: 'Bit Manipulation',
        subtitle: 'Count set bits with remainder/division, unsigned shifts, and Brian Kernighan’s algorithm',
        icon: '🔢',
        accent: 'border-duo-blue/50 hover:border-duo-blue',
        badgeColor: 'text-duo-blue bg-duo-blue/15'
      }
    ];
