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
      'Initialize prev to null and curr to head; iterate while curr is not null',
      'For each iteration, save next = curr.next before overwriting curr.next with prev',
      'Update prev from curr and move curr to next in preparation for the next step',
      'Return prev at the end as the new list head'
    ],
    stepCode: [
      'var prev: ListNode? = null\nvar curr = head\nwhile (curr != null) {',
      'val next = curr.next\ncurr.next = prev\nprev = curr\ncurr = next\n}\nreturn prev'
    ],
    explanation: 'Save next before updating curr.next to keep the traversal path. After each step, prev becomes the new head; return prev when all nodes are reversed.'
  },
  {
    id: 'll-s3-reverse-list',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Reverse Linked List',
    pattern: 'Pointer Manipulation · Null Guard and Type Safety',
    goal: 'Implement reverse with typed pointers and proper null handling.',
    example: 'head = ListNode(1; ListNode(2; ListNode(3; null)) → result head points to ListNode(3)',
    prompt: 'Type the complete Kotlin function that reverses a linked list:',
    codeTemplate: 'fun reverseList(head: ListNode?): ListNode? {\n    var curr = head\n    var prev: ListNode? = ___\n    while (curr != null) {\n        val next = ___\n        curr.next = ___\n        prev = ___\n        curr = ___\n    }\n    return ___\n}',
    answers: ['null', 'curr.next', 'prev', 'curr', 'next', 'prev'],
    hint: 'Initialize prev to null. Save curr.next before modifying it. Update prev from curr, and move curr to next. Return prev as the new head.',
    explanation: 'Type both pointers with ListNode?. Initialize prev to null; type prev correctly to avoid compiler errors like Nothing?. Iterate safely while curr is not null; return prev as the new head.'
  }
];
