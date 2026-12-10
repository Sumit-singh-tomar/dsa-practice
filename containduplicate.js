const nums = [1,2,2,3,4,5];
const set = new Set();

for(let i = 0; i < nums.length; i++) {

    if (set.has(nums[i])) {
       console.log(true);
       return;
    } 

        set.add(nums[i]);
    }
    
    console.log(false);

// const nums = [1,2,2,3,4,5];

// for(let i = 0; i < nums.length; i++) {
//     for(let j = 0; j < nums.length; j++) {
//         if (i != j && nums[i] == nums[j]) {
//             console.log(true);
//             return;
//         }
//     }
// }

// console.log(false);