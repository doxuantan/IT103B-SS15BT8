const nameMission = document.getElementById("mission")
console.log(nameMission);
const btnClick = document.getElementById("btn")
console.log(btnClick);


const ul = document.getElementById("unoder-list")
console.log(ul);


btnClick.addEventListener("click", (event)=>{
    event.preventDefault();

    let missionName = nameMission.value.trim()
    if(missionName === ""){
        alert("Vui lòng nhập nhiệm vụ")
        return;
    }

    let li = document.createElement("li")
    li.innerText = missionName
    li.classList.add("css-li")
    let btnDelete = document.createElement("button")
    btnDelete.innerText = `X`
    
    btnDelete.addEventListener("click", ()=>{
        if (confirm("Bạn có chắc muốn xóa nhiệm vụ không")) {
            li.remove()
        }
    })
    li.appendChild(btnDelete)
    ul.appendChild(li)
})
