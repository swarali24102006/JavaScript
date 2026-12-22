function addition(no1,no2)
{
    let add = 0
    add = no1 + no2
    return add
}

function main()
{
  let i = 0;
  let j = 0;

  i = prompt("Enter First Number : ")
  j = prompt("Enter Second Number : ")

  let ans = addition(i,j)

  console.log("Addition is",ans)
}

main()


//prompt() is a browser API. It is available in web browsers, but it is not normally available as a global function in Node.js