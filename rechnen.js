  let number1;
    let number2;
    const plus=()=>{
        ablesen();
     document.querySelector(".Ergebnis").innerHTML=number1+number2
    }
    const minus=()=>{
        ablesen();
     document.querySelector(".Ergebnis").innerHTML=number1-number2
    }
    const geteilt=()=>{
        ablesen();
     document.querySelector(".Ergebnis").innerHTML=number1/number2
    }
    const mal=()=>{
        ablesen();
     document.querySelector(".Ergebnis").innerHTML=number1*number2
    }
    const ablesen=()=>{
  number1 = parseFloat(document.querySelector("#number1").value);
    number2 = parseFloat(document.querySelector("#number2").value);
    }