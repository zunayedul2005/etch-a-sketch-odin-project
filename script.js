//dom elements

const container = document.querySelector("#container");
const button = document.querySelector("#button");

function createGrid(squaresperside){

    container.innerHTML = "";
    const totalsquares = squaresperside**2;

    for(let i=0; i<totalsquares; i++){

        let square = document.createElement("div");
        square.classList.add("grid-square");

        square.style.width = `calc(100% / ${squaresperside})`;
        square.style.height = `calc(100% / ${squaresperside})`;

        //add opacity memory
        square.dataset.opacity = "0";

        container.appendChild(square);
    }


}


//container mouse event:


function getRandomColour(){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor ( Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;

}
container.addEventListener("mouseover", (e)=>{
    
    if(e.target.matches(".grid-square")){
        if(!e.target.style.backgroundColor){
        e.target.style.backgroundColor = getRandomColour();
    }

    let currentOpacity = parseFloat( e.target.dataset.opacity || 0);
    if(currentOpacity<1) {
        currentOpacity += 0.1;

        e.target.dataset.opacity = currentOpacity;
        e.target.style.opacity = currentOpacity;
    }


 } 
});

createGrid(16);

//user input button
button.addEventListener("click", ()=> {
    const input = prompt("Enter the grid dimentions, max input 100");
    const size = parseInt(input, 10);
    if(input===null || input==="" ) {
    return;  
    } 
    if(isNaN(size) || size<1 || size>100){
        alert(" Please enter a value between 1-100");
        return;
    }

    createGrid(size);

})


const resetBtn = document.querySelector("#resetBtn");
resetBtn.addEventListener("click", reset);
function  reset(){
    const allSquares = document.querySelectorAll(".grid-square")
    allSquares.forEach( (square) => {
        square.style.backgroundColor ="";
        square.style.opacity = "";
        square.dataset.opacity = "0";
    })
}