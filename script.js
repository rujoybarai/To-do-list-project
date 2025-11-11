const input = document.getElementById("input");
const containList=document.querySelector(".contain-list");
const addBtn=document.querySelector(".btn");

addBtn.addEventListener("click",()=>{

  if(input.value === ''){
    alert("please enter your value");
  }else{
    let li = document.createElement("li");
    li.innerHTML=input.value;
    containList.appendChild(li);

    let spanBtn=document.createElement("span");
     spanBtn.innerHTML="\u00d7";
     li.appendChild(spanBtn);
  }
  input.value='';
})

containList.addEventListener("click",(e)=>{
  if(e.target.tagName === 'LI'){
    e.target.classList.toggle("checked");
  }else if(e.target.tagName === 'SPAN'){
    e.target.parentElement.remove();
  }
},false);
