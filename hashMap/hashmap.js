class hashMap {
    constructor(capacity = 16){
        this.table = new Array(capacity);
        this.size = 0;
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode % this.table.length;
    }
    
    set(key, value){
        const index = this.hash(key);

        if (!this.table[index]) {
            this.table[index] = [];
        }

        // If it the key exist then change the value of it.
        const bucket = this.table[index];
        for(let pair of bucket){
            if(pair[0] === key){
                pair[1] = value;
                return;
            }
        }

        bucket.push([key, value]);
        this.size++;
    }

    get(key){
        const index = this.hash(key);
        const bucket = this.table[index];

        if(!bucket){
            return undefined;
        }

        for(let pair of bucket){
            if(pair[0] === key){
                return pair[1];
            }
        }

        return undefined;
    }

    has(key){
        const index = this.hash(key);
        const bucket = this.table[index];

        if(!bucket){
            return false;
        }

        for(let pair of bucket){
            if(pair[0] === key){
                return true;
            }
        }

        return false;
    }

    remove(key){
        const index = this.hash(key);
        const bucket = this.table[index];

        if(!bucket){
            return undefined;
        }

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i][0] === key){
                bucket.splice(i, 1);
                this.size--;

                return true;
            }
        }

        return false;
    }

    length(){
        return this.size;
    }

    clear(){
        this.table = new Array(16);
        this.size = 0;
    }

    keys(){
        let result = []
        for(let i = 0; i < this.table.length; i++){
            const bucket = this.table[i];

            if(bucket){
                for (let pair of bucket){
                    result.push(pair[0]);
                }
            }
        }

        console.log(result);
    }

    values(){
        let result = []
        for(let i = 0; i < this.table.length; i++){
            const bucket = this.table[i];

            if(bucket){
                for (let pair of bucket){
                    result.push(pair[1]);
                }
            }
        }

        console.log(result);
    }

    entries(){
        let result = []
        for(let i = 0; i < this.table.length; i++){
            const bucket = this.table[i];

            if(bucket){
                for (let pair of bucket){
                    result.push(pair);
                }
            }
        }

        console.log(result);
    }

}

const test = new hashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')