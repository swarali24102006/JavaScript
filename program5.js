function addition(no1,no2)
{
    let add = 0
    add = no1 + no2
    return add
}

function main()
{
  let i = 11;
  let j = 10;

  let ans = addition(i,j)

 let ret = console.log("Addition is",ans)

 console.log(ret)
}

main()


//prompt() is a browser API. It is available in web browsers, but it is not normally available as a global function in Node.js