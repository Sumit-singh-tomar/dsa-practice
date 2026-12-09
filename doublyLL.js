class Node {
  constructor(data) {
    this.prev = null;
    this.data = data;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertAtBegining(value) {
    const newNode = new Node(value);

    if (this.head == null) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    newNode.next = this.head;
    this.head.prev = newNode;
    this.head = newNode;
  }

  insertAtEnd(value) {
    const newNode = new Node(value);

    if (this.head == null) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    newNode.prev = this.tail;
    this.tail.next = newNode;
    this.tail = newNode;
    // let temp = this.head;

    // while (temp.next != null) {
    //   temp = temp.next;
    // }

    // temp.next = newNode;
    // newNode.prev = temp;
  }

  insertAtPosition(value, position) {
    if (position == 0) {
      this.insertAtBegining(value);
      return;
    }

    const newNode = new Node(value);

    let temp = this.head;

    let i = 0;

    while (temp != null && i < position - 1) {
      temp = temp.next;
      i++;
    }

    if (temp == null) {
      console.error("Out of range position");
      return;
    }

    if (temp.next == null) {
      temp.next = newNode;
      newNode.prev = temp;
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

    if (this.head.next != null) {
      this.head.next.prev = null;
    }

    if (this.head == this.tail) {
      this.tail = null;
    }

    this.head = this.head.next;
  }

  deleteAtEnd() {
    if (this.head == null) {
      console.log("Linked List Empty");
      return;
    }

    if (this.head == this.tail) {
      this.head = null;
      this.tail = null;
      return;
    }

    this.tail = this.tail.prev;
    this.tail.next = null;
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

    while (temp != null && i < position) {
      prev = temp;
      temp = temp.next;
      i = i + 1;
    }

    if (temp == null) {
      console.log("Out of range");
      return;
    }

    if (temp.next == null) {
      prev.next = null;
      this.tail = prev;
      return;
    }

    prev.next = temp.next;
    temp.next.prev = prev;
  }

  printLL() {
    let head = this.head;
    let tail = null;

    while (head != null) {
      console.log(head.data);
      tail = head;
      head = head.next;
    }

    while (tail != null) {
      console.log("back", tail.data);
      tail = tail.prev;
    }
  }
}

const l1 = new DoublyLinkedList();

l1.insertAtBegining(10);
l1.insertAtBegining(5);
l1.insertAtBegining(2);
l1.insertAtEnd(20);
l1.insertAtPosition(22, 4);

// l1.deleteAtBegining();
// l1.deleteAtEnd();
l1.deleteAtPosition(4);

l1.printLL();
