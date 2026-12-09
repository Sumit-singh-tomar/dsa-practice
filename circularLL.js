class Node {
  constructor(data) {
    this.prev = null;
    this.data = data;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertAtBegining(value) {
    const newNode = new Node(value);

    if (this.head == null) {
      this.head = newNode;
      this.tail = newNode;

      this.head.next = this.head;
      this.head.prev = this.head;

      return;
    }

    newNode.next = this.head;
    newNode.prev = this.tail;
    this.tail.next = newNode;
    this.head.prev = newNode;
    this.head = newNode;
  }

  insertAtEnd(value) {
    const newNode = new Node(value);

    if (this.head == null) {
      this.head = newNode;
      this.tail = newNode;

      this.head.next = this.head;
      this.head.prev = this.head;
      return;
    }

    newNode.next = this.head;
    newNode.prev = this.tail;
    this.tail.next = newNode;
    this.head.prev = newNode;
    this.tail = newNode;
  }

  insertAtPosition(value, position) {
    if (position == 0) {
      this.insertAtBegining(value);
      return;
    }

    const newNode = new Node(value);

    let temp = this.head;

    let i = 0;

    while (i < position - 1 && temp.next !== this.head) {
      temp = temp.next;
      i++;
    }

    if (temp.next === this.head) {
      newNode.next = this.head;
      newNode.prev = temp;

      temp.next = newNode;
      this.head.prev = newNode;

      this.tail = newNode;
      return;
    }

    newNode.next = temp.next;
    newNode.prev = temp;
    temp.next.prev = newNode;
    temp.next = newNode;
  }

  deleteAtBegining() {
    if (this.head == null) {
      return;
    }
    if (this.head == this.tail) {
      this.head = null;
      this.tail = null;
      return;
    }

    this.head = this.head.next;
    this.head.prev = this.tail;
    this.tail.next = this.head;
  }

  deleteAtEnd() {
    let temp = this.head;
    let prev = temp;

    if (this.head == null) {
      console.log("Linked List Empty");
      return;
    }

    this.tail = this.tail.prev;
    this.tail.next = this.head;
    this.head.prev = this.tail;
  }

  deleteAtPosition(position) {
    let temp = this.head;
    let prev = temp;

    if (this.head == null) {
      console.log("Linked List Empty");
      return;
    }

    if (position == 0) {
      this.deleteAtBegining();
      return;
    }

    let i = 0;

    while (i < position && temp.next !== this.head) {
      temp = temp.next;
      i++;
    }

    // Position is out of range
    if (i != position) {
      console.log("Out of range");
      return;
    }

    // Deleting the last node
    if (temp === this.tail) {
      this.tail = this.tail.prev;
      this.tail.next = this.head;
      this.head.prev = this.tail;
      return;
    }

    // Deleting a middle node
    temp.prev.next = temp.next;
    temp.next.prev = temp.prev;
  }

  printLL() {
    let temp = this.head;

    if (temp == null) return;

    do {
      console.log(temp.data);
      temp = temp.next;
    } while (temp !== this.head);
  }
}

const l1 = new CircularLinkedList();

l1.insertAtBegining(10);
l1.insertAtBegining(5);
l1.insertAtBegining(2);
l1.insertAtEnd(20);
// l1.insertAtPosition(22, 4);

// l1.deleteAtBegining();
// l1.deleteAtEnd();
// l1.deleteAtPosition(4)

l1.printLL();
