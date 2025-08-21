let singIn = document.getElementById('singIn')
let logform = document.getElementById('logform')
let email = document.getElementById('email')
let password = document.getElementById('password')
let btn = document.getElementById('btn')

logform.addEventListener('submit',function(x){
x.preventDefault();
localStorage.setItem('email',email.value)
localStorage.setItem('password',password.value)
email.value = '';
password.value = '';
alert('sucsses')
})

// // ممكن تكتبها بالطريقة ديه برده علشان تمنع
// //  المستخدم من ادخال قيم فارغة بس انت حاليا بتستخدم ريكوايرد
// //  ولكن ينصح ياستخدام اف علشان ريكوايرد يسهل تجاوزها
// if(email.value && password.value){
// localStorage.setItem('email',email.value)
// localStorage.setItem('password',password.value)
// email.value = '';
// password.value = '';
// }