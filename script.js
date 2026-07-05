const counterElement = document.getElementById("counter");

const plus = document.getElementById("plus");

const minus = document.getElementById("minus");

const reset = document.getElementById("reset");

const step = document.getElementById("step");

let counter = 0;

const MAX = 100;

const MIN = 0;

function animate(){

    counterElement.classList.add("pop");

    setTimeout(()=>{
        counterElement.classList.remove("pop");
    },200);

}

function updateButtons(){

    plus.disabled = counter >= MAX;

    minus.disabled = counter <= MIN;

}

function updateCounter(value){

    counter += value;

    if(counter>MAX){

        counter=MAX;

    }

    if(counter<MIN){

        counter=MIN;

    }

    counterElement.textContent = counter;

    animate();

    updateButtons();

}

plus.addEventListener("click",()=>{

    updateCounter(Number(step.value));

});

minus.addEventListener("click",()=>{

    updateCounter(-Number(step.value));

});

reset.addEventListener("click",()=>{

    counter=0;

    counterElement.textContent=counter;

    animate();

    updateButtons();

});

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowUp"){

        updateCounter(Number(step.value));

    }

    if(e.key==="ArrowDown"){

        updateCounter(-Number(step.value));

    }

    if(e.key==="r" || e.key==="R"){

        counter=0;

        counterElement.textContent=counter;

        animate();

        updateButtons();

    }

});

updateButtons();