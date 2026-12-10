import { names,num} from "./hello.js";
import { hello,sum,user} from "./function.js";
import { Users } from "./Users.js";
let output = document.getElementById('outputUser')
console.log(names);
Users.forEach(u=>{
    output.innerHTML+=`
    <p>${u.email}</p>
    <img src="${u.image}">
    <p>${u.university}</p>
    `;
})
console.log(num);
hello()
//hello
sum(10,20)
user()
//30