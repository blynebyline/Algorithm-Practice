class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    append(value){
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.nextNode = newNode;
            this.tail = newNode;
        }

        this.size++;
    }

    prepend(value){
        const newNode = new Node(value, this.head);
        this.head = newNode;
        if(!this.tail){
            this.tail = newNode;
        }

        this.size++;
    }

    getSize(){
        return this.size;
    }

    getHead(){
        return this.head;
    }

    getTail(){
        return this.tail;
    }

    getAt(index){
        if(index > this.size || index <= 0){
            throw new RangeError(`Index must be between 1 and ${this.size}`);
        }
        let current = this.head

        for(let i = 1; i <= index; i++){
            current = current.nextNode
        }

        return current;
    }

    pop(){
        if(!this.head){
            return undefined
        }

        let headValue = this.head;
        this.head = this.head.nextNode;

        if(!this.head){
            this.tail = null;
        }
        this.size--;

        return headValue;
    }

    contains(value){
        if(!this.head){
            return false;
        }
        let current = this.head;

        while(current){
            if(current.value === value) {
                return true;
            }
            current = current.nextNode;
        }

        return false;
    }

    findIndex(value){
        if(!this.head){
            return -1;
        }
        let current = this.head;
        let i = 1;

        while(current){
            if(current.value === value) {
                return i;
            }
            current = current.nextNode;
            i++;
        }

        return -1;
    }

    toString() {
        let current = this.head;
        let result = "";

        while (current) {
        result += `( ${current.value} ) -> `;
        current = current.nextNode;
        }

        result += "null";
        return result;
    }
}

class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);
list.prepend(50);

console.log(list.toString());
console.log(list.contains(50));
