let docs = document.body;

let expression="";
let display= document.querySelector('.display');



let btn_ac = document.getElementById('ac');
console.log(btn_ac);
btn_ac.addEventListener("click", () => {
    expression = "";
    display.value = "";
});




let btn_percent = document.getElementById('percent');
console.log(btn_percent);
btn_percent.addEventListener("click", () => {
    expression = String(Number(expression) / 100);
    display.value = expression;
});




let btn_del = document.getElementById('del');
console.log(btn_del);
btn_del.addEventListener("click", () => {
    expression = expression.slice(0, -1);
    display.value = expression;
});





let btn_8 = document.getElementById('8');
btn_8.addEventListener("click", (e => {
    
     expression += btn_8.value;
    display.value = expression;
    console.log(expression);
}))


let btn_9 = document.getElementById('9');

btn_9.addEventListener("click", () => {
 
     expression += btn_9.value;
    display.value = expression;
    console.log(expression);
});


let btn_7 = document.getElementById('7');
btn_7.addEventListener("click", (e => {
    expression += btn_7.value;
    display.value = expression;
    console.log(expression);
}))



let btn_6 = document.getElementById('6');
btn_6.addEventListener("click", (e => {
    
    expression += btn_6.value;
    display.value = expression;
    console.log(expression);
}))



let btn_5 = document.getElementById('5');
btn_5.addEventListener("click", (e => {
    expression += btn_5.value;
    display.value = expression;
    console.log(expression);
}))


let btn_4 = document.getElementById('4');
btn_4.addEventListener("click", (e => {
 expression += btn_4.value;
    display.value = expression;
    console.log(expression);
}))


let btn_3 = document.getElementById('3');
btn_3.addEventListener("click", (e => {
    expression += btn_3.value;
    display.value = expression;
    console.log(expression);
}))



let btn_2 = document.getElementById('2');
btn_2.addEventListener("click", (e => {
  expression += btn_2.value;
    display.value = expression;
    console.log(expression);
}))



let btn_1 = document.getElementById('1');
btn_1.addEventListener("click", (e => {
    expression += btn_1.value;
    display.value = expression;
    console.log(expression);
}))

let btn_0 = document.getElementById('0');
btn_0.addEventListener("click", (e => {
  expression += btn_0.value;
    display.value = expression;
    console.log(expression);
}))
let btn_00 = document.getElementById('00');
btn_00.addEventListener("click", (e => {
    expression += btn_00.value;
    display.value = expression;
    console.log(expression);
}))
let btn_plus = document.getElementById("+");
let btn_sub = document.getElementById("-");
let btn_multiply = document.getElementById("*");
let btn_divide = document.getElementById("/");

btn_plus.addEventListener("click", () => {
    expression += "+";
    display.value = expression;
    console.log(expression);
});

btn_sub.addEventListener("click", () => {
    expression += "-";
    display.value = expression;
    console.log(expression);
});

btn_multiply.addEventListener("click", () => {
    expression += "*";
    display.value = expression;
    console.log(expression);
});

btn_divide.addEventListener("click", () => {
    expression += "/";
    display.value = expression;
    console.log(expression);
});



let btn_equal = document.getElementById("=");

btn_equal.addEventListener("click", () => {
    try {
        let result = Function("return " + expression)();

        display.value = result;
        expression = String(result);
    }
    catch {
        display.value = "Error";
        expression = "";
    }
});
