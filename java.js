document.getElementById("loadBtn").addEventListener("click",()=>{
      setTimeout(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(Response=>Response.json())
    .then(data=>{
    
        let list=document.getElementById("list")
        list.innerHTML="";

        data.forEach(user => {
            let li=document.createElement("li")
            li.textContent=user.name;
            list.appendChild(li);
        });
    })
    },2000)
    .catch(err=>
        console.log(err))
});
