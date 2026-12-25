// Linked list interview drills
const LINKED_LIST_DRILLS = [
  {
    id: 'll-s1-reverse-list',
    deck: 'linkedlist',
    stage: 1,
    type: 'mcq',
    problem: 'Reverse Linked List',
    pattern: 'Pointer Manipulation · Iteration with Null Guard',
    goal: 'Reverse a singly linked list in-place with constant extra space.',
    example: '[1→2→3→null] → [3→2→1→null]',
    prompt: 'What must be saved before modifying curr.next?',
    options: [
      'The next node (curr.next) for the following iteration',
      'A temporary ListNode created during reversal',
      'The head node itself, to avoid losing the list reference',
      'Nothing; modifying curr.next is safe without any extra save'
    ],
    correctIndex: 0,
    explanation: 'Save curr.next (the forward link) before overwriting curr.next. This preserves access to remaining nodes for the next iteration.'
  },
  {
    id: 'll-s2-reverse-list',
    deck: 'linkedlist',
    stage: 2,
    type: 'chain',
    problem: 'Reverse Linked List',
    pattern: 'Pointer Manipulation · Three-Step Reversal',
    goal: 'Reverse the linked list step-by-step using a prev pointer.',
    example: '[1→2→3] → [3→2→1]',
    prompt: 'Order the reversal steps:',
    steps: [
      'Initialize prev as null and curr at the head',
      'While curr is not null, save its next node before changing its link',
      'Point curr back to prev, then move prev and curr one node forward',
      'Return prev as the new head after the traversal ends'
    ],
    stepCode: [
      'var prev: ListNode? = null\nvar curr = head',
      'while (curr != null) {\n    val next = curr.next',
      'curr.next = prev\nprev = curr\ncurr = next\n}',
      'return prev'
    ],
    explanation: 'Save the forward link before reversing it. After each iteration, prev is the reversed prefix and curr is the unprocessed suffix; when curr becomes null, prev is the new head. This also handles an empty list: the loop does not run and null is returned.'
  },
  {
    id: 'll-s3-reverse-list',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Reverse Linked List',
    pattern: 'Pointer Manipulation · Null Guard and Type Safety',
    goal: 'Implement reverse with typed pointers and proper null handling.',
    example: 'At the start, there is no previous node, so prev is null.',
    prompt: 'Complete the declaration so prev can point to a ListNode or null:',
    codeTemplate: 'var prev: ListNode? = ___',
    answers: ['null'],
    hint: 'Before processing the head, the reversed prefix is empty.',
    explanation: 'The explicit ListNode? type allows prev to hold null initially and a node after the first iteration, avoiding inference as Nothing?.'
  }
];
