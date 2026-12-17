const  nums = [3,0,2]
const length = nums.length;

    const expectedSum = (length * (length + 1)) / 2;
    let actualSum = 0;

    for (let i = 0; i < nums.length; i++) {
        actualSum += nums[i];
    }

    console.log(expectedSum - actualSum);

// const nums = [0,1]

// const sorted = nums.sort();

// for (let i = 0; i < sorted.length; i++) {
//     if ((sorted[i + 1]) - sorted[i] != 1) {
//         console.log(sorted[i] + 1);
//         break;
//     }
// }

// console.log(sorted);