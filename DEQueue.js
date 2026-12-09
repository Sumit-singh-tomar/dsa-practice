class DoubleEndedQueue {
  constructor(size) {
    this.arr = new Array(size);
    this.size = size;
    this.front = -1;
    this.rear = -1;
  }

  isFull() {
    return this.rear + 1 == this.front;
  }

  isEmpty() {
    return this.front == -1;
  }

  insertFront(value) {
    if (this.isFull()) {
      console.log("Queue Overflow");
      return;
    }

    if (this.isEmpty()) {
      this.front = 0;
      this.rear = 0;
    } else if (this.front == 0) {
      this.front = this.size - 1;
    } else {
      this.front--;
    }

    this.arr[this.front] = value;
  }

  insertRear(value) {
    if (this.isFull()) {
      console.log("Queue Overflow");
      return;
    }

    if (this.isEmpty()) {
      this.front = 0;
      this.rear = 0;
    } else {
      this.rear++;
    }

    this.arr[this.rear] = value;
  }

  deleteFront() {
    if (this.isEmpty()) {
      console.log("Queue is Empty");
      return;
    }

    const deleted = this.arr[this.front];
    this.arr[this.front] = undefined;

    if (this.front === this.rear) {
      this.front = -1;
      this.rear = -1;
    } else if (this.front + 1 == this.size) {
      this.front = 0;
    } else {
      this.front++;
    }

    return deleted;
  }

  deleteRear() {
    if (this.isEmpty()) {
      console.log("Queue is Empty");
      return;
    }

    const deleted = this.arr[this.rear];
    this.arr[this.rear] = undefined;

    if (this.rear == this.front) {
      this.rear = -1;
      this.front = -1;
    } else if (this.rear == 0 && this.front > 0) {
      this.rear = this.size - 1;
    } else {
      this.rear--;
    }

    return deleted;
  }

  display() {
    if (this.isEmpty()) {
      console.log("Deque is Empty");
      return;
    }

    let result = "";

    let i = this.front;

    while (true) {
      result += this.arr[i] + " ";

      if (i === this.rear) break;

      i = (i + 1) % this.size;
    }
    console.log(result);
  }
}

const dq = new DoubleEndedQueue(4);
dq.insertFront(1);
dq.insertFront(2);
dq.display();
dq.insertRear(3);
dq.insertRear(4);

dq.deleteFront()
dq.deleteRear()
dq.display();
