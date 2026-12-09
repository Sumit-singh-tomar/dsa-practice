class Stack {
    constructor(size){
        this.arr = new Array(size);
        this.top = -1;
        this.size = size;
    }

    push(element){
        if (this.top === this.size - 1) {
            console.log("stack overflow");
            return;
        }

        this.top++;
        this.arr[this.top] = element 
    }

    isEmpty(){
        return this.top == -1
    }

    pop(){
        if(this.isEmpty()){
            console.error("Stack is Empty");
            return;
        }

        const value = this.arr[this.top];
        this.top--;
        return value;
    }

    print(){
        console.log(this.arr);
    }
}

const s = new Stack(4);

s.push(1);
s.push(2);
s.push(3);

s.print();

console.log(s.pop());
console.log(s.pop());