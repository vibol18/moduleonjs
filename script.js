import { names,num} from "./hello.js";
import { hello,sum,user} from "./function.js";
import { Users } from "./Users.js";
let output = document.getElementById('outputUser')
console.log(names);
Users.forEach(u=>{
    output.innerHTML+=
    `<article class="user-card">
        <div class="card-top">
          <img class="avatar" src="${u.image}" alt="${u.firstName} ${u.lastName}" loading="lazy" />
          <div class="user-identity">
            <h2>${u.firstName} ${u.lastName}</h2>
            <p class="username">@${u.username}</p>
            <span class="role-badge ${u.role === "admin" ? "admin" : ""}">
              ${u.role}
            </span>
          </div>
        </div>

        <div class="card-details">
          <div class="detail-row">
            <span class="detail-label">Email</span>
            <span class="detail-value">${u.email}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Phone</span>
            <span class="detail-value">${u.phone}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Title</span>
            <span class="detail-value">${u.company?.title || "N/A"}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Location</span>
            <span class="detail-value">${u.address?.city}, ${u.address?.stateCode}</span>
          </div>
        </div>
      </article>
    `
})
console.log(num);
hello()
//hello
sum(10,20)
user()
//30