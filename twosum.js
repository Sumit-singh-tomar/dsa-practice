// Array solution for the Two Sum problem:

// const arr = [2,7,11,15];
// const target = 9;

// for (let i = 0; i < nums.length; i++) {
//         for (let j = 0; j < nums.length; j++) {
//             if (i != j && nums[i] + nums[j] == target) {
//                 return [i, j]
//             }
//         }
// }

// Hash Map solution for the Two Sum problem:

const arr = [3, 4, 2];
const target = 6;

const map = new Map();

for (let i = 0; i < arr.length; i++) {
    let val = target - arr[i]

    if (map.has(val)) {
        console.log(map.get(val), i);
        return;
    }

    map.set(arr[i], i);
}