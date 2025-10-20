const buttons = document.querySelectorAll("button");

const totalscore = document.getElementById("totalscore");
const final = document.getElementById("final");
const playscoreEL = document.getElementById("playerscore");
const computerscoreEL = document.getElementById("computerscore");
let playscore = 0;
let computerscore = 0;







buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        const result = playround(button.id,computerplay());
        final.textContent = result;

        


    })
})


function computerplay(){
    let arr = ["snake","water","gun"];
    let rndm = Math.floor(Math.random()*3);
    return arr[rndm]
}
function playround(playerselection,computerselection){
    if(playerselection === computerselection){
        return "It's a Tie";
    }
    else if((playerselection === "snake" && computerselection === "water")||(playerselection === "water" && computerselection === "gun")||(playerselection === "gun" && computerselection === "snake")){
        
        playscore++;
        playscoreEL.textContent = playscore;
        return "your choice : " + playerselection + " " + "and computer choice : " + computerselection + "   " + "Hurray you wins!!  "  


    }
    else{
        computerscore++;
        computerscoreEL.textContent = computerscore;
        return "your choice : " + playerselection + " " + "and computer choice : " + computerselection + " " + "shit!!you loose. "

    }

}




