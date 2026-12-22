import {addition} from "./program6.js";
function main()
{
    console.assert(addition(11,10)==21)
    console.assert(addition(20,31)==50)
}

main()

//console.assert() reports a failed condition but does not stop program execution. 
//assert in c terminates the execution if condition is fail