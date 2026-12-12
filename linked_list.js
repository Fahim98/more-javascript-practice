// ============================================
//  LINKED LIST — A Complete Guide in JavaScript
// ============================================

// -----------------------------------------------
// 🔗 WHAT IS A LINKED LIST?
// -----------------------------------------------
// A linked list is a linear data structure where
// elements (called "nodes") are NOT stored in
// contiguous memory like arrays. Instead, each
// node holds:
//   1. A VALUE (the data)
//   2. A POINTER (reference to the next node)
//
// Think of it like a treasure hunt:
//   each clue (node) tells you where to find the next one.
//
//  [10 | →] --→ [20 | →] --→ [30 | →] --→ null
//   head                                    (end)
// -----------------------------------------------

// =====================
// STEP 1: The Node Class
// =====================
// Every linked list is made up of nodes.
// A node is the smallest building block.

class Node {
  constructor(value) {
    this.value = value; // The data this node stores
    this.next = null;   // Pointer to the next node (starts as null)
  }
}

// ===========================
// STEP 2: The LinkedList Class
// ===========================
// The linked list manages the chain of nodes.
// It keeps track of the "head" (first node) and the size.

class LinkedList {
  constructor() {
    this.head = null; // The first node in the list (empty at start)
    this.size = 0;    // How many nodes are in the list
  }

  // -----------------------------------------
  // 📌 OPERATION 1: PREPEND (Add to Beginning)
  // -----------------------------------------
  // Time Complexity: O(1) — Always instant!
  // This is where linked lists SHINE vs arrays.
  // Arrays need to shift every element when you
  // insert at the beginning — O(n). Lists don't.

  prepend(value) {
    const newNode = new Node(value); // Create a new node
    newNode.next = this.head;        // Point it to the current head
    this.head = newNode;             // Make it the new head
    this.size++;
  }

  // -----------------------------------------
  // 📌 OPERATION 2: APPEND (Add to End)
  // -----------------------------------------
  // Time Complexity: O(n) — Must walk to the end.
  // (Can be O(1) if we also track a "tail" pointer)

  append(value) {
    const newNode = new Node(value);

    // If the list is empty, this new node becomes the head
    if (!this.head) {
      this.head = newNode;
      this.size++;
      return;
    }

    // Otherwise, walk to the last node
    let current = this.head;
    while (current.next) {   // Keep going until there's no next
      current = current.next;
    }
    current.next = newNode;  // Link the last node to our new node
    this.size++;
  }

  // -----------------------------------------
  // 📌 OPERATION 3: INSERT AT INDEX
  // -----------------------------------------
  // Time Complexity: O(n) — Must walk to the position.

  insertAt(value, index) {
    // Validate index
    if (index < 0 || index > this.size) {
      console.log("Index out of bounds!");
      return;
    }

    // Inserting at 0 is the same as prepend
    if (index === 0) {
      this.prepend(value);
      return;
    }

    const newNode = new Node(value);
    let current = this.head;

    // Walk to the node just BEFORE the target index
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    // Rewire the pointers:
    //   Before: A → C
    //   After:  A → B → C
    newNode.next = current.next; // B points to C
    current.next = newNode;      // A points to B
    this.size++;
  }

  // -----------------------------------------
  // 📌 OPERATION 4: REMOVE FROM INDEX
  // -----------------------------------------
  // Time Complexity: O(n)

  removeFrom(index) {
    if (index < 0 || index >= this.size) {
      console.log("Index out of bounds!");
      return null;
    }

    let removedNode;

    // Special case: removing the head
    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next; // Move head to the second node
      this.size--;
      return removedNode.value;
    }

    // Walk to the node just BEFORE the one we want to remove
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    // Rewire: skip over the target node
    //   Before: A → B → C
    //   After:  A ------→ C   (B is removed)
    removedNode = current.next;
    current.next = removedNode.next;
    this.size--;
    return removedNode.value;
  }

  // -----------------------------------------
  // 📌 OPERATION 5: REMOVE BY VALUE
  // -----------------------------------------
  // Finds and removes the first node with the given value.

  removeValue(value) {
    if (!this.head) return null;

    // If the head holds the value
    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      return value;
    }

    // Walk the list looking for the value
    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next; // Skip the matched node
        this.size--;
        return value;
      }
      current = current.next;
    }

    console.log(`Value ${value} not found in the list.`);
    return null;
  }

  // -----------------------------------------
  // 📌 OPERATION 6: SEARCH
  // -----------------------------------------
  // Time Complexity: O(n) — Must walk through nodes.
  // (Unlike arrays, you can't jump to index directly)

  search(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.value === value) {
        return index; // Found it! Return the position.
      }
      current = current.next;
      index++;
    }

    return -1; // Not found
  }

  // -----------------------------------------
  // 📌 OPERATION 7: REVERSE THE LIST
  // -----------------------------------------
  // A classic interview question!
  // Time Complexity: O(n)
  //
  // The idea: flip every pointer to point backward.
  //   Before: 10 → 20 → 30 → null
  //   After:  null ← 10 ← 20 ← 30

  reverse() {
    let prev = null;
    let current = this.head;

    while (current) {
      const next = current.next; // Save the next node
      current.next = prev;       // Reverse the pointer
      prev = current;            // Move prev forward
      current = next;            // Move current forward
    }

    this.head = prev; // prev is now the new head
  }

  // -----------------------------------------
  // 📌 OPERATION 8: PRINT THE LIST
  // -----------------------------------------
  // Visualize the list as a string.

  print() {
    if (!this.head) {
      console.log("(empty list)");
      return;
    }

    let current = this.head;
    const values = [];

    while (current) {
      values.push(current.value);
      current = current.next;
    }

    console.log(values.join(" → ") + " → null");
  }

  // -----------------------------------------
  // 📌 OPERATION 9: GET SIZE
  // -----------------------------------------

  getSize() {
    return this.size;
  }

  // -----------------------------------------
  // 📌 OPERATION 10: CHECK IF EMPTY
  // -----------------------------------------

  isEmpty() {
    return this.size === 0;
  }
}

// =============================================
// 🧪 STEP 3: LET'S TEST EVERYTHING!
// =============================================
// Run this file:  node linked_list.js

const list = new LinkedList();

console.log("=== Building the List ===");
list.append(10);
list.append(20);
list.append(30);
list.print();  // 10 → 20 → 30 → null

console.log("\n=== Prepend 5 ===");
list.prepend(5);
list.print();  // 5 → 10 → 20 → 30 → null

console.log("\n=== Insert 15 at index 2 ===");
list.insertAt(15, 2);
list.print();  // 5 → 10 → 15 → 20 → 30 → null

console.log("\n=== Remove from index 3 ===");
const removed = list.removeFrom(3);
console.log(`Removed: ${removed}`);
list.print();  // 5 → 10 → 15 → 30 → null

console.log("\n=== Remove value 10 ===");
list.removeValue(10);
list.print();  // 5 → 15 → 30 → null

console.log("\n=== Search for 15 ===");
const idx = list.search(15);
console.log(`Found 15 at index: ${idx}`);  // 1

console.log("\n=== Reverse the List ===");
list.reverse();
list.print();  // 30 → 15 → 5 → null

console.log(`\nSize: ${list.getSize()}`);    // 3
console.log(`Is empty: ${list.isEmpty()}`);  // false


// =============================================
// 📊 LINKED LIST vs ARRAY — QUICK COMPARISON
// =============================================
//
// | Operation          | Array    | Linked List |
// |--------------------|----------|-------------|
// | Access by index    | O(1) ✅  | O(n) ❌     |
// | Insert at start    | O(n) ❌  | O(1) ✅     |
// | Insert at end      | O(1)*    | O(n)**      |
// | Insert in middle   | O(n)     | O(n)***     |
// | Delete from start  | O(n) ❌  | O(1) ✅     |
// | Search             | O(n)     | O(n)        |
// | Memory             | Fixed    | Dynamic     |
//
// *  Amortized for dynamic arrays
// ** O(1) if you keep a tail pointer
// ***O(1) once you have the reference to the node
//
// =============================================
// 🤔 WHEN TO USE A LINKED LIST?
// =============================================
// ✅ Frequent insertions/deletions at the beginning
// ✅ You don't know the size of data in advance
// ✅ You don't need random access (index-based)
// ✅ Implementing stacks, queues, or graphs
//
// ❌ DON'T use when you need fast index access
// ❌ DON'T use when memory overhead matters
//    (each node stores an extra pointer)
// =============================================
