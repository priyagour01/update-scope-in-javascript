// Global scope: har jaghah accessiable ho skta h 
// variable programe ke har hisse me use kiya jata h ye variable function ya {} block 
// ke bahar banaya jata hain.

let x = 20;

function show() {
    console.log(x);
}
show();
console.log(x)
document.getElementById('global').innerHTML =
"This is Global variable = " + x;