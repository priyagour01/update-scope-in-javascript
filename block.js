// Block scope : sirf { } ke ander chalta hain.
// Agar { } block(if,for,while,ya koi bhi block) ke ander let ya const variable banaya ho
// toh wo sirf usi block ke ander use ho skta hai.
// block ke bahar access krne pr error aayega

{
    let a = 70;
    console.log(a);
    document.getElementById("block").innerHTML =
    "Block ke andar a = " + a;
}

// console.log(a)