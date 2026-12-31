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
  },
  {
    id: 'll-s1-reorder-list',
    deck: 'linkedlist',
    stage: 1,
    type: 'mcq',
    problem: 'Reorder List',
    pattern: 'Fast / Slow Pointers · Reverse and Weave',
    goal: 'Reorder a singly linked list in-place as L0 → Ln → L1 → Ln-1 → …',
    example: '[1→2→3→4] → [1→4→2→3]',
    prompt: 'After finding the midpoint and reversing the second half, how should the two halves be combined?',
    options: [
      'Alternately splice one node from the reversed second half between nodes of the first half',
      'Append the reversed second half after the first half unchanged',
      'Copy all values into an array and rebuild the list',
      'Sort both halves before joining them'
    ],
    correctIndex: 0,
    explanation: 'Reordering is an in-place weave: save each half’s next pointer, link a node from the reversed second half after the current first-half node, then advance both pointers.'
  },
  {
    id: 'll-s2-reorder-list',
    deck: 'linkedlist',
    stage: 2,
    type: 'chain',
    problem: 'Reorder List',
    pattern: 'Fast / Slow Pointers · Reverse and Weave',
    goal: 'Find the midpoint, reverse the latter half, and weave the two halves in-place.',
    example: '[1→2→3→4→5] → [1→5→2→4→3]',
    prompt: 'Order the in-place reorder steps:',
    steps: [
      'Return immediately for a list with fewer than two nodes',
      'Advance slow by one and fast by two until fast reaches the end',
      'Detach the second half after slow',
      'Reverse the detached half by saving each next node before changing its link',
      'Save both next nodes before alternating links from the two halves'
    ],
    stepCode: [
      'if (head == null || head.next == null) return',
      'while (fast != null && fast.next != null) {\n    slow = slow?.next\n    fast = fast.next?.next\n}',
      'var secondHead = slow?.next\nslow?.next = null',
      'var prev: ListNode? = null\nvar curr = secondHead\nwhile (curr != null) {\n    val next = curr.next\n    curr.next = prev\n    prev = curr\n    curr = next\n}\nsecondHead = prev',
      'var first = head\nvar second = prev\nwhile (second != null) {\n    val firstNext = first?.next\n    val secondNext = second.next\n    first?.next = second\n    second.next = firstNext\n    first = firstNext\n    second = secondNext\n}'
    ],
    explanation: 'The midpoint split leaves the first half at least as long as the second. Reversing the second half puts its desired order at the front; alternating nodes then produces the required arrangement. Saving next references before rewiring prevents losing either remainder. Time is O(n), with O(1) extra space.'
  },
  {
    id: 'll-s3-reorder-list',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Reorder List',
    pattern: 'Pointer Manipulation · Save Before Splicing',
    goal: 'Preserve the rest of the first half before connecting its current node to the second half.',
    example: 'Before first.next is overwritten, keep the original successor so traversal can continue.',
    prompt: 'Complete the saved first-half successor:',
    codeTemplate: 'val firstNext = first?.___',
    answers: ['next'],
    hint: 'Read the link that currently points to the next node in the first half.',
    explanation: 'Save `first.next` before linking `first` to a node from the reversed half. The saved pointer lets the weave continue through the remaining first-half nodes.'
  },
  {
    id: 'll-s1-merge-two-sorted-lists',
    deck: 'linkedlist',
    stage: 1,
    type: 'mcq',
    problem: 'Merge Two Sorted Lists',
    pattern: 'Dummy Node · Tail Pointer',
    goal: 'Merge two sorted linked lists by reusing their nodes.',
    example: '[1→2→4] + [1→3→4] → [1→1→2→3→4→4]',
    prompt: 'What should the tail pointer do after linking the smaller current node?',
    options: [
      'Advance to that linked node, then advance the corresponding input pointer',
      'Stay at the dummy node until both lists end',
      'Advance both input pointers together regardless of their values',
      'Allocate a copy of the node and leave both input pointers unchanged'
    ],
    correctIndex: 0,
    explanation: 'The tail always marks the last node in the merged prefix. Link the smaller current node, then move tail and only that source list’s pointer forward.'
  },
  {
    id: 'll-s2-merge-two-sorted-lists',
    deck: 'linkedlist',
    stage: 2,
    type: 'chain',
    problem: 'Merge Two Sorted Lists',
    pattern: 'Dummy Node · Tail Pointer',
    goal: 'Build the merged list in sorted order and append the unconsumed suffix.',
    example: 'When either list ends, the other remaining suffix is already sorted.',
    prompt: 'Order the iterative merge steps:',
    steps: [
      'Create a dummy node and set tail to it; keep working pointers for both heads',
      'Repeat while both working pointers refer to nodes',
      'Link the smaller current node after tail, then advance tail and only that source pointer',
      'Attach the remaining suffix and return the node after dummy'
    ],
    stepCode: [
      'val dummy = ListNode(Int.MIN_VALUE)\nvar tail = dummy\nvar curr1 = list1\nvar curr2 = list2',
      'while (curr1 != null && curr2 != null) {',
      'if (curr1.`val` <= curr2.`val`) {\n    tail.next = curr1\n    tail = curr1\n    curr1 = curr1.next\n} else {\n    tail.next = curr2\n    tail = curr2\n    curr2 = curr2.next\n}',
      '}\ntail.next = curr1 ?: curr2\nreturn dummy.next'
    ],
    explanation: 'The dummy node simplifies initialization, while tail maintains the merged list’s end. Since each input is already sorted, when one list empties its remaining suffix can be attached directly. Time is O(m+n); extra space is O(1) when reusing nodes.'
  },
  {
    id: 'll-s3-merge-two-sorted-lists',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Merge Two Sorted Lists',
    pattern: 'Kotlin · Nullable Tail Splice',
    goal: 'Attach whichever sorted suffix still has nodes after the main comparison loop.',
    example: 'If curr1 is null, use curr2; otherwise use curr1.',
    prompt: 'Complete the nullable fallback expression:',
    codeTemplate: 'tail.next = curr1 ___ curr2',
    answers: ['?:'],
    hint: 'Use Kotlin’s Elvis operator to select the non-null remaining list.',
    explanation: 'The Elvis expression chooses curr1 when non-null, otherwise curr2. The remaining nodes are already sorted, so no additional loop is needed.'
  },
  {
    id: 'll-s1-remove-nth-from-end',
    deck: 'linkedlist',
    stage: 1,
    type: 'mcq',
    problem: 'Remove Nth Node From End of List',
    pattern: 'Two Pointers · Dummy Head',
    goal: 'Remove the nth node from the end in one pass.',
    example: '[1→2→3→4→5], n = 2 → [1→2→3→5]',
    prompt: 'Why add a dummy node before the original head?',
    options: [
      'It gives the predecessor of the head a node, so removing the original head uses the same rewiring',
      'It stores the list length so the fast pointer can skip traversal',
      'It makes the list circular while the pointers move',
      'It copies the first node so its value is preserved'
    ],
    correctIndex: 0,
    explanation: 'If the target is the original head, its predecessor would otherwise be missing. A dummy predecessor lets the same slow.next rewiring handle every removal position.'
  },
  {
    id: 'll-s2-remove-nth-from-end',
    deck: 'linkedlist',
    stage: 2,
    type: 'chain',
    problem: 'Remove Nth Node From End of List',
    pattern: 'Two Pointers · Fixed Gap',
    goal: 'Use a dummy node and a fixed fast/slow gap to locate the target predecessor in one pass.',
    example: 'When fast reaches the last node, slow is immediately before the node to remove.',
    prompt: 'Order the one-pass removal steps:',
    steps: [
      'Link a dummy node before head and initialize both pointers at dummy',
      'Advance fast by n links to establish the gap',
      'Move fast and slow together until fast reaches the last node',
      'Skip slow.next, then return dummy.next'
    ],
    stepCode: [
      'val dummyHead = ListNode(0)\ndummyHead.next = head\nvar slow: ListNode? = dummyHead\nvar fast: ListNode? = dummyHead',
      'for (i in 0 until n) {\n    fast = fast?.next\n}\nif (fast == null) return dummyHead.next',
      'while (fast?.next != null) {\n    slow = slow?.next\n    fast = fast.next\n}',
      'slow?.next = slow?.next?.next\nreturn dummyHead.next'
    ],
    explanation: 'The fast pointer stays n nodes ahead. When it reaches the last node, slow is the predecessor of the nth node from the end. The dummy node also makes deleting the original head uniform. Time is O(L), with O(1) extra space.'
  },
  {
    id: 'll-s3-remove-nth-from-end',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Remove Nth Node From End of List',
    pattern: 'Kotlin · Nullable Pointer Rewire',
    goal: 'Bypass the target node by linking its predecessor to its successor.',
    example: 'If slow is the predecessor, bypass slow.next to remove that node.',
    prompt: 'Complete the safe link to the node after the one being removed:',
    codeTemplate: 'slow?.next = ___',
    answers: ['slow?.next?.next'],
    hint: 'Follow the successor link twice, accounting for nullable nodes.',
    explanation: 'Assigning the node after `slow.next` to `slow.next` skips the target. Safe calls keep the pointer update null-safe.'
  },
  {
    id: 'll-s1-add-two-numbers',
    deck: 'linkedlist',
    stage: 1,
    type: 'mcq',
    problem: 'Add Two Numbers',
    pattern: 'Two Linked Lists · Digit-by-Digit Carry',
    goal: 'Add two non-negative numbers whose digits are stored in reverse order.',
    example: '[2→4→3] + [5→6→4] → [7→0→8]',
    prompt: 'How should a missing node from a shorter list contribute to a sum?',
    options: [
      'Treat it as digit 0 with an Elvis fallback',
      'Stop the loop immediately',
      'Use the carry as the missing node’s value',
      'Copy the remaining node reversed'
    ],
    correctIndex: 0,
    explanation: 'An absent current node contributes zero. `curr1?.val ?: 0` and `curr2?.val ?: 0` safely normalize both lists to the same per-position sum.'
  },
  {
    id: 'll-s2-add-two-numbers',
    deck: 'linkedlist',
    stage: 2,
    type: 'chain',
    problem: 'Add Two Numbers',
    pattern: 'Dummy Head · Carry Propagation',
    goal: 'Build the sum list one digit at a time while carrying overflow.',
    example: 'When 9 + 9 + carry 1 produces 19, append 9 and carry 1.',
    prompt: 'Order the digit-addition steps:',
    steps: [
      'Create a dummy head and result pointer, then initialize pointers and carry',
      'Repeat while either list has a node or carry remains',
      'Sum both nullable digits plus carry, then derive the new carry',
      'Advance both input pointers and append the digit node',
      'Return dummy.next after all carry has been appended'
    ],
    stepCode: [
      'val dummy = ListNode(0)\nvar ans = dummy\nvar curr1 = l1\nvar curr2 = l2\nvar carry = 0',
      'while (curr1 != null || curr2 != null || carry != 0) {',
      'val sum = (curr1?.`val` ?: 0) + (curr2?.`val` ?: 0) + carry\ncarry = sum / 10',
      'curr1 = curr1?.next\ncurr2 = curr2?.next\nval nextNode = ListNode(sum % 10)\nans.next = nextNode\nans = nextNode\n}',
      'return dummy.next'
    ],
    explanation: 'Each loop position contributes at most one digit from each list and at most one carry. The loop continues until both lists end and carry becomes zero, so a final carry creates an extra node. Time is O(max(m,n)); auxiliary space is O(max(m,n)) for the result list.'
  },
  {
    id: 'll-s3-add-two-numbers',
    deck: 'linkedlist',
    stage: 3,
    type: 'syntax',
    problem: 'Add Two Numbers',
    pattern: 'Kotlin · Elvis and Carry',
    goal: 'Write the per-digit sum while safely treating a missing node as zero.',
    example: 'curr1 = null, curr2.val = 8, carry = 1 → sum = 9',
    prompt: 'Complete the nullable-digit sum:',
    codeTemplate: 'val sum = (curr1?.`val` ?: 0) + (curr2?.`val` ?: 0) + ___',
    answers: ['carry'],
    hint: 'The digit sum also includes the carry from the previous position.',
    explanation: 'Parens make the Elvis-fallback values explicit. Adding `carry` last contributes the propagated carry to the current position.'
  }
];
