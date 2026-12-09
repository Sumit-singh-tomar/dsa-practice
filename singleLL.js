class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  insertAtBegining(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  insertAtEnd(data) {
    const newNode = new Node(data);
    if (this.head != null) {
      let temp = this.head;
      while (temp.next != null) {
        temp = temp.next;
      }
      temp.next = newNode;
    } else {
      this.head = newNode;
    }
  }

  insertAtPosition(data, position) {
    if (position == 0) {
      this.insertAtBegining(data);
      return;
    }

    const newNode = new Node(data);
    let temp = this.head;
    let i = 0;
    while (i < position - 1 && temp != null) {
      temp = temp.next;
      i = i + 1;
    }

    if (temp == null) {
      console.log("Position out of range");
      return;
    }

    const t = temp.next;
    temp.next = newNode;
    newNode.next = t;
  }

  deleteAtBegining() {
    let temp = this.head;

    if (temp == null){
        return;
    }

    this.head = this.head.next;
  }

  deleteAtEnd() {
    let temp = this.head;
    let prev = temp;
   
    if (temp == null){
        console.log("List is Empty")
        return;
    }

    if(temp.next == null){ // if single node 
        temp = null
        return
    }

    while (temp.next != null) {
      prev = temp;
      temp = temp.next;
    }
    
    prev.next = null;
  }

  deleteAtPosition(position) {
    let temp = this.head;

    if (temp == null){
        return;
    }

    if (position == 0) {
      this.deleteAtBegining();
      return;
    }

    let i = 0;
    while (temp.next != null && i < position - 1) {
      temp = temp.next;
      i = i + 1;
    }

    if (temp.next == null) {
      console.log("out of range position");
      return;
    }

    temp.next = temp.next.next;
  }

  print() {
    let temp = this.head;

    while (temp != null) {
      console.log(temp.data);
      temp = temp.next;
    }
  }
}

const l1 = new LinkedList();
// l1.insertAtEnd(1);
l1.insertAtEnd(2);
// l1.insertAtEnd(3);
// l1.insertAtEnd(4);
l1.insertAtBegining(0)
l1.insertAtBegining(1)
// l1.insertAtPosition(5, 4);
// l1.deleteAtBegining();
// l1.deleteAtEnd()
// l1.deleteAtPosition(3);

l1.print();
