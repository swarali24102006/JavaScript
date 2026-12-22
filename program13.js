function minNumber(no1,no2,no3)
{
    if(no1<no2 && no1<no3)
    {
        return no1
    }
    else if(no2<no3)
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
  no1 = 11
  no2 = 21
  no3 = 51
  let iret = 0
  iret = minNumber(no1,no2,no3)
  
  console.log(`Minimum Number is ${iret}`)
}

main()