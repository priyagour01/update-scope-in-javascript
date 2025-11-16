// Function scope: sirf function ke ander bna hua rehta h 
// function ke ander banaya hua variable sirf usi function ke ander accessiable hota h.
// function ke bahar use krenge toh error aayega

function test() {
    let y =30;
    console.log(y);
}
test();
// console.log(y);

function rest1 () {
    let z = 35;
    console.log(z);
    return z;
}
let result = rest1();
document.getElementById('function').innerHTML =
"This is function variable = " + result;