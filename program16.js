function Average(no1,no2)
{
    let avg = 0
    avg = (no1+no2)/2
    return avg
}

function main()
{
  let no1 = 0
  let no2 = 0
 
  no1 = 21
  no2 = 10

  let iret = 0
  iret = Average(no1,no2)
  
  console.log(`Average is ${iret}`)
}

main()