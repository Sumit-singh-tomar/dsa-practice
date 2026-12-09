class Queue {
    constructor(size){
        this.arr = new Array(size);
        this.front = -1;
        this.rear = -1;
        this.size = size;
    }

    isEmpty(){
        return this.front == -1;
    }

    isFull(){
        return this.rear == this.size - 1;
    }

    enqueue(value){
        if(this.isFull()){
            console.log("Queue overflow");
            return;
        }

        if (this.isEmpty()){
            this.front = 0;
        }

        this.rear++;
        this.arr[this.rear] = value;
    }

    dequeue(){
        if(this.isEmpty()){
            console.log("Queue underflow");
            return;
        }

        const deletedElement = this.arr[this.front];

        if(this.front == this.rear){
            this.front = -1;
            this.rear = -1;
        } else {
            this.front++
        }


        return deletedElement
    }

        peek() {
        if (this.isEmpty()) {
            console.log("Queue is Empty");
            return;
        }

        return this.arr[this.front];
    }

    display() {
        if (this.isEmpty()) {
            console.log("Queue is Empty");
            return;
        }

        let result = "";

        for (let i = this.front; i <= this.rear; i++) {
            result += this.arr[i] + " ";
        }

        console.log(result);
    }
}

const q = new Queue(4);

q.enqueue(1);
q.enqueue(2);
q.enqueue(3);

q.display();

console.log(q.dequeue());
console.log(q.dequeue());
console.log(q.dequeue());

q.enqueue(4);
q.enqueue(5);
q.enqueue(6);

q.display();
