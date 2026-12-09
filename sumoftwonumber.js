const l1 = [2, 7, 11, 15, 5];
const l2 = [3, 5, 6, 2];

    const res = [];
    let counter = 0;
    let carry = 0;
    let i = 0;


    while (l1[i] != undefined || l2[i] != undefined || carry != 0) {
        console.log(i);
        let sum = carry;

        if(l1[i] != undefined){
            sum += l1[i];
        }

        if(l2[i] != undefined){
            sum += l2[i];
        }


        res[counter] = Math.floor(sum % 10);

        carry = Math.floor(sum / 10);

        counter++;
        i++;
    }

    console.log(res)