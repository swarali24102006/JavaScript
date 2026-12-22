function minNumber(no1,no2,no3,no4)
{
    if(no1<no2 && no1<no3 && no1<no4)
    {
        return no1
    }
    else if(no2<no3 && no2<no4)
    {
        return no2
    }
    else if(no3<no4)
    {
        return no3
    }
    else
    {
        return no4
    }
}

function main()
{
  let no1 = 0
  let no2 = 0
  let no3 = 0
  let no4 = 0
  no1 = 21
  no2 = 11
  no3 = 51
  no4 = 101
  let iret = 0
  iret = minNumber(no1,no2,no3,no4)
  
  console.log(`Minimum Number is ${iret}`)
}

main()