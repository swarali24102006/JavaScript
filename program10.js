function maxNumber(no1,no2)
{
    if(no1>no2)
    {
        return no1
    }
    else
    {
        return no2
    }
}

function main()
{
  let no1 = 0
  let no2 = 0
  no1 = 11
  no2 = 21
  let iret = 0
  iret = maxNumber(no1,no2)
  
  console.log(`Max Number is ${iret}`)
}

main()