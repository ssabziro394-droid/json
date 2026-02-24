import { GetUser, DeletUser, PosUser, EditUser } from "./main.js";

let api = "http://localhost:3001/data"
let box = document.querySelector(".box")
let addForm = document.querySelector(".addForm")
let dialog = document.querySelector(".dialog")
let dialog1 = document.querySelector(".dialog1")
let closes = document.querySelector(".closes")
let add = document.querySelector(".add")
let aww = document.querySelector(".aww")
let res = document.querySelector(".res")
let info = document.querySelector(".info")
let idx = null
let srch = document.querySelector(".srch")
let delet = document.querySelector(".delet")


srch.oninput = () => {
    let value = srch.value.toLowerCase()

    let arr = document.querySelectorAll(".box tr")
    arr.forEach((el) => {
        let text = el.innerText.toLowerCase()
        if (text.includes(value)) {
            el.style.display = ""
        }
        else {
            el.style.display = "none"
        }
    })
}





add.onclick = () => {
    dialog.show()
}
closes.onclick = () => {
    dialog.close()
}
res.onclick = () => {
    dialog1.close()
}


addForm.onsubmit = (event) => {
    event.preventDefault()
    let obj = {
        name: addForm["name"].value,
        job: addForm["job"].value,
    }
    if (aww.innerHTML == "Edit") {
        EditUser(idx, obj)
        aww.innerHTML = "Add"
        idx = null
    }
    else {
        PosUser(obj)
    }
    addForm.reset()
}





function filt(el) {
    idx = el.id
    aww.innerHTML = "Edit"
    addForm["name"].value = el.name
    addForm["job"].value = el.job
}


delet.onclick = () => {
    let checks = document.querySelectorAll(".checkItem:checked")

    checks.forEach((el) => {
        DeletUser(el.value)
    })
}





function Showuser(data) {
    box.innerHTML = ""
    data.forEach(el => {




        let tr = document.createElement("tr")
        let tdName = document.createElement("td")
        let tdId = document.createElement("td")
        let tdjob = document.createElement("td")
        let tdAction = document.createElement("td")
        let btnDelet = document.createElement("button")
        let btnEdit = document.createElement("button")
        let btninfo = document.createElement("button")
        let tdCheck = document.createElement("td")
        let check = document.createElement("input")

        check.type = "checkbox"
        check.className = "checkItem"

        check.value = el.id
        tdName.innerHTML = el.name
        tdId.innerHTML = el.id
        tdjob.innerHTML = el.job
        btnDelet.innerHTML = "Delet"
        btnEdit.innerHTML = "Edit"
        btninfo.innerHTML = "Info"
        
        
        btnEdit.onclick = () => {
            filt(el)
            dialog.show()
        }
        
        
        btnDelet.onclick = () => {
            DeletUser(el.id)
        }
        btninfo.onclick = () => {
            dialog1.show()
            
            info.innerHTML = `
            <h2>Information</h2>
            <p><b>Name</b> ${el.name}</p> 
            <p><b>Data Job</b> ${el.job}</p>`
        }
        
        
        
        
        
        tdAction.append(btnDelet, btnEdit, btninfo)
        tdCheck.append(check)
        tr.append(tdCheck,tdId, tdName, tdjob, tdAction)
        box.append(tr)


    });
}

export { api, Showuser }

