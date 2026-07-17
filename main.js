const num = document.querySelectorAll('.digit')
const operator = document.querySelectorAll('.math-op')
const display = document.querySelector('#screen-output')
const equal = document.querySelector('#btn-calc-total')
const allClear = document.querySelector('#btn-all-clear')
const clear = document.querySelector('#btn-delete')
const plusMinus = document.querySelector('#btn-toggle-sign')
const percentage = document.querySelector('#btn-percent')
const decimal = document.querySelector('#btn-dot')

let num1 = 0
let num2 = 0
let result = 0
let oper = ''
let count = 0

num.forEach((item) => {
    item.addEventListener('click', () => {
        display.innerHTML += item.innerHTML
    })
})

operator.forEach((item) => {
    item.addEventListener('click', () => {
        count = 0
        num1 = Number(display.innerHTML)
        oper = item.innerHTML
        console.log("num1", num1)
        console.log("operator", oper)
        display.innerHTML = ""
    })
})

equal.addEventListener('click', () => {
    num2 = Number(display.innerHTML)
    console.log("num2", num2)

    if (oper === '+') {
        result = num1 + num2
        display.innerHTML = result
    }
    else if (oper === '-') {
        result = num1 - num2
        display.innerHTML = result
    }
    else if (oper === 'x') {
        result = num1 * num2
        display.innerHTML = result
    }
    else if (oper === '/') {
        result = num1 / num2
        display.innerHTML = result
    }
})

allClear.addEventListener('click', () => {
    display.innerHTML = ''
})

clear.addEventListener('click', () => {
    if (display.innerHTML === 'Infinity'
        || display.innerHTML === "-Infinity"
        || display.innerHTML === "NaN"
        || display.innerHTML === "-Error") display.innerHTML = ''
    display.innerHTML = display.innerHTML.slice(0, -1)
})

plusMinus.addEventListener('click', () => {
    display.innerHTML *= -1
})

percentage.addEventListener('click', () => {
    display.innerHTML = display.innerHTML / 100
})

decimal.addEventListener('click', () => {
    if (count === 0) {
        display.innerHTML += decimal.innerHTML
        count++
    }
})


