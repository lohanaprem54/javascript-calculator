function pick(val){
    document.getElementById("Data").value  +=val;
}

function Solve(){
   var store= document.getElementById("Data").value ;
   var Euqal= eval(store);
   document.getElementById("Data").value=Euqal; 
}

function clr(){
    document.getElementById("Data").value = "";
}
