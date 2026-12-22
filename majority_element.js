const nums = [2,2,2,3,1,1,3,4]

const map = new Map();

for (let i = 0; i < nums.length; i++) {
  if (map.has(nums[i])) {
    map.set(nums[i], map.get(nums[i]) + 1);
  } else {
    map.set(nums[i], 1);
  }
}

let max = 0;
let k = 0;
for(let [key, value] of map){
    if (max < value) {
        max = value;
        k = key
    }
}

console.log(k);