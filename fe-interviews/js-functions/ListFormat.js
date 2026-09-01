function listFormat(arr = [], args){
    let tempArray = [...arr]
    let str = ''
    const {sorted, unique, length} = args

    if(unique){
        tempArray = [...new Set(tempArray)]
    }

    if(sorted){
       tempArray.sort((a,b) => a.localeCompare(b))
    }

    if(length){
        for(let i =0; i < length && i < tempArray.length; i++){
            str += tempArray[i] + " "
        }
        if(tempArray.length > length){
            str += `and ${tempArray.length - length} more`
        }
    }

    return str.trim()
}







// listFormat([]); // ''

// listFormat(['Bob']); // 'Bob'
// listFormat(['Bob', 'Alice']); // 'Bob and Alice'

// listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'John']);
// // 'Bob, Ben, Tim, Jane and John'

// listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'John'], {
//   length: 3,
// }); // 'Bob, Ben, Tim and 2 others'

// listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'John'], {
//   length: 4,
// }); // 'Bob, Ben, Tim, Jane and 1 other'

// listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'John'], {
//   length: 3,
//   sorted: true,
// }); // 'Ben, Bob, Jane and 2 others'

// listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'John', 'Bob'], {
//   length: 3,
//   unique: true,
// }); // 'Bob, Ben, Tim and 2 others'

listFormat(['Bob', 'Ben', 'Tim', 'Jane', 'Johnny', 'gaurav', 'clutch Kumar'], {
  length: 3,
  sorted: true,
  unique: true,
}); // 'Bob, Ben, Tim and 2 others'

// listFormat(['Bob', 'Ben', '', '', 'John']); // 'Bob, Ben and John'


