const events = [
 {time:"09:14:02",source:"Identity service",event:"Failed login — user01",severity:"medium",status:"Review"},
 {time:"09:14:19",source:"Identity service",event:"Failed login — user01",severity:"medium",status:"Review"},
 {time:"09:14:36",source:"Identity service",event:"Failed login — user01",severity:"medium",status:"Review"},
 {time:"09:16:10",source:"Identity service",event:"Successful login — user01",severity:"high",status:"Validate"},
 {time:"09:18:44",source:"File server",event:"Restricted share access denied",severity:"high",status:"Investigate"},
 {time:"09:20:03",source:"Endpoint security",event:"Unusual sign-in context alert",severity:"info",status:"Correlate"}
];
const tbody=document.getElementById("eventRows");
const filter=document.getElementById("severityFilter");
function render(){
 const selected=filter.value;
 const visible=events.filter(e=>selected==="all"||e.severity===selected);
 tbody.innerHTML=visible.map(e=>`<tr><td>${e.time}</td><td>${e.source}</td><td>${e.event}</td><td><span class="severity ${e.severity}">${e.severity.toUpperCase()}</span></td><td class="state">${e.status}</td></tr>`).join("");
}
filter.addEventListener("change",render);
render();
