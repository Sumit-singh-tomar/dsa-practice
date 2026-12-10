const nums = [1,2,3,1];
const k = 3

const map = new Map();

for(let i = 0; i < nums.length; i++) {
    if(map.has(nums[i])) {
        const val = map.get(nums[i]);
                
        if (i - val <= k) {
            console.log(true);
            return;
        }
    }

    map.set(nums[i], i);
}

console.log(false);