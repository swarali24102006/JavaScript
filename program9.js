function checkeven(no)
{
    if(no%2==0)
    {
        return true
    }
    else
    {
        return false
    }
}

function main()
{
  let no = 0
  no = 11
  let bret = false
  bret = checkeven(no)
  if(bret==true)
  {
    console.log("Even Number")
  }
  else
  {
    console.log("Odd Number")
  }

}

main()