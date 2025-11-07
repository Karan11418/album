console.log("karan ndhanraj kumar jaiswal ");
let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function () {
  let items = document.querySelectorAll('.item')
  document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function () {
  let items = document.querySelectorAll('.item')
  document.querySelector('.slide').prepend(items[items.length - 1])
})



// // a=40;
// // b=30;

// // console.log(a+b);




// // const a = ;
// // const b = ;
// // const c = ;

// // const d = (-b - Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);

// // console.log("The value of d is:", d);


// function factorial(n) {
//   if (n < 0) return undefined;
//   if (n === 0 || n === 1) return 1;
//   return n * factorial(n - 1);
// }


// console.log(factorial(5));