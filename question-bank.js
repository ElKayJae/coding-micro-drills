// Shared metadata and assembly for the topic question banks.
const DRILLS = [...ARRAY_DRILLS, ...TWO_POINTER_DRILLS];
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
