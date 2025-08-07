let inp = document.getElementById("inp")
let btn = document.getElementById("btn")
let state = 'create'
let tmp;
let dataPro = JSON.parse(localStorage.getItem("saveDate")) || []
// create function
btn.addEventListener('click' , function(){
let obj = {
inp:inp.value,
done:false
}
if(state === 'create'){
if(inp.value != ''){
    dataPro.push(obj)
    localStorage.setItem("saveDate" , JSON.stringify(dataPro))


}
}else{
btn.innerHTML = 'update'


btn.innerHTML = 'Add Task'
dataPro[ tmp ] = obj
}

localStorage.setItem("saveDate" , JSON.stringify(dataPro))
inp.value = ''
location.reload()

})
for(let i = 0;i<dataPro.length;i++){
readData(i)

}
// read function
function readData(i){
let tasks = document.createElement("div")
let BtnUpdate = document.createElement("button")
let BtnDelete = document.createElement("button")
let checkBox = document.createElement("input")
checkBox.type = "checkBox"
tasks.textContent = dataPro[i].inp
tasks.classList.add('tasks')
checkBox.classList.add('check')
BtnUpdate.classList.add('update')
BtnDelete.classList.add('delete')
BtnUpdate.textContent = 'Update'
BtnDelete.textContent = 'Delete'
checkBox.checked = dataPro[i].done
checkBox.addEventListener('click' , function(){
   dataPro[i].done =  checkBox.checked
    localStorage.setItem("saveDate" , JSON.stringify(dataPro))
alert("برافو عليك 🎉")
})
document.body.append(tasks,BtnUpdate,BtnDelete,checkBox)
BtnUpdate.addEventListener('click' , function(){
update(i)
})
BtnDelete.addEventListener('click' , function(){
del(i)
})
localStorage.setItem("saveDate" , JSON.stringify(dataPro))
}

// update function
function update(i){
inp.value = dataPro[i].inp
btn.innerHTML = 'Update'
state = 'update'
tmp = i;

}

// delete function
function del(i){
dataPro.splice(i,1)
localStorage.setItem("saveDate" , JSON.stringify(dataPro))
location.reload()
}

