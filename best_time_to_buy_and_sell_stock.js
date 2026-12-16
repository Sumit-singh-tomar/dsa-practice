const prices = [7, 1, 5, 3, 6, 4]
let min = prices[0];
let profit = 0;

for (let i = 0; i < prices.length; i++) {
     min = Math.min(min, prices[i]);

     profit = Math.max(profit, prices[i] - min);
}

console.log(profit);

// const map = new Map();
//     let minPrice = prices[0];
//     map.set(minPrice, 0);

//     for (let i = 0; i < prices.length; i++) {
//         if (minPrice > prices[i]) {
//             minPrice = prices[i];
//             map.set(minPrice, i);
//         }
//     }

//     let maxPrice = prices[map.get(minPrice)];
//     for (let j = map.get(minPrice); j < prices.length; j++) {
//         if (maxPrice < prices[j]){
//             maxPrice = prices[j];
//         }
//     };

//     if (maxPrice == minPrice) {
//         return 0;
//     } else{
//         return maxPrice - minPrice;
//     }