function maxNumber(no1,no2,no3)
{
    if(no1>no2 && no1>no3)
    {
        return no1
    }
    else if(no2>no3)
    {
        return no2
    }
    else
    {
        return no3
    }
}

function main()
{
  let no1 = 0
  let no2 = 0
  let no3 = 0
  no1 = 21
  no2 = 11
  no3 = 51
  let iret = 0
  iret = maxNumber(no1,no2,no3)
  
  console.log(`Maximum Number is ${iret}`)
}

main()