const prices = [1, 5, 3, 6, 4, 8];
let netProfit = 0;
    let min = prices[0];
    let profit = 0;

    for(let i = 0; i < prices.length; i++) {
        min = Math.min(min, prices[i]);
        
        profit = Math.max(profit, prices[i] - min);

        if (prices[i] > min) {
            netProfit = netProfit + profit;
            profit = 0;
            min = prices[i];
        }

    }

    console.log(netProfit);