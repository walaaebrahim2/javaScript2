function convertValue(){

  var dollar =document.getElementById("dollar").value;
  var result=document.getElementById("result");  


  if (dollar==""){
    result.innerHTML="Enter value";
    return false;
  } else if(isNaN(dollar)){
    result.innerHTML ="Enter Numder Not Text";
    return false;
  }else if( dollar<0){
       result.innerHTML="Enter Positive Number";
    return false;
  } else if(dollar==0){
    result.innerHTML=" Enter Numder Rather Than Zero";
    return false;
  }else{
    result.innerHTML=dollar*50;
    return false;
  }
  
}