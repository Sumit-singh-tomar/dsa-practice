const arr = [8, 2, 1, 4, 5, 7, 6, 9, 3, 12, 11];

for (let i = 0; i < arr.length; i++) {
  let min = arr[i];
  let index = i;

  for (let j = i; j < arr.length; j++) {
    if (min > arr[j]){
        min = arr[j];
        index = j;
    }
  }

  console.log(min);

  const temp = arr[i];
  arr[i] = min;
  arr[index] = temp;

}

console.log(arr);
