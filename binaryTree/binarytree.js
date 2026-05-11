class Node{
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }

}

class Tree{
    constructor(arr){
        this.root = buildTree(arr);
    }

    includes(value, node = this.root){
        if(node === null) return false;
        
        if(value === node.val) return true;

        if(value < node.val){
            return this.includes(value, node.left);
        } else {
            return this.includes(value, node.right);
        }

    }

    insert(value){
        
    }
}

function buildTree(arr){
    const sortedArray = [...new Set(arr)].sort((a, b) => a - b);
    console.log(sortedArray);
    function builder(start, end){

        if(start > end){
            return null;
        }

        const m = Math.floor((start + end) / 2);
        const root = new Node(sortedArray[m]);
        root.left = builder(start, m - 1);

        root.right = builder(m + 1, end);

        return root;

    }

    return builder(0, sortedArray.length - 1);
}

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

console.log(tree.root);
console.log(tree.includes(7999));