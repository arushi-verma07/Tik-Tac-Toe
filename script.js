let div = document.getElementsByClassName("div")
console.log(div)
let isX=true
for(let i =0; i<div.length; i++){
    div[i].addEventListener("click", clickFunc)

    function clickFunc(){
        if(isX){
            div[i].innerHTML="0";
            isX=false;
        }
        else{
            div[i].innerHTML="X"
            isX=true;
        }
    }
}
