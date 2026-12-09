class Queue {
  constructor(size) {
    this.size = size;
    this.front = -1;
    this.rear = -1;
    this.arr = new Array(size);
  }

  isEmpty() {
    if (this.front == -1) {
      return true;
    }
  }

  isFull() {
    if ((this.rear + 1) % this.size == this.front) {
      return true;
    }
  }

  enqueue(value) {
    if (this.isFull()) {
      console.log("Queue is Overflow");
      return;
    }

    if (this.isEmpty()) {
      this.front = 0;
      this.rear = 0;
    } else {
      this.rear = (this.rear + 1) % this.size;
    }

    this.arr[this.rear] = value;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is Empty");
      return;
    }
    this.arr[this.front] = null;

    if (this.front == this.rear) {
      this.front = -1;
      this.rear = -1;
    } else {
      this.front = (this.front + 1) % this.size;
    }
  }

  display() {
    let i = this.front;

    console.log(this.arr);

    while (true) {
      console.log(this.arr[i]);

      if (i == this.rear) return;

      i = (i + 1) % this.size;
    }
  }
}

const cq = new Queue(5);
cq.enqueue(1);
cq.enqueue(2);
cq.enqueue(3);
cq.enqueue(4);
cq.enqueue(5);
cq.dequeue();
cq.dequeue();
cq.enqueue(6);
cq.enqueue(7);
cq.display();