
/* Lägg till din JavaScript-kod här under.*/
"use strict";

/*invänta DOM, hela sidan laddas. Stäng in alla enskilda händelser (klick på generera, radera och byt typsnitt) inom samma
"DOMContentLoaded", annars blir det fel och bara en fungerar*/
document.addEventListener("DOMContentLoaded", () => {
    //Hämta id för knapp generate. Lyssna efter att den klickas på.
    document.getElementById("generate").addEventListener("click", function(event){
        //förhindra att formulär laddar om sidan
        event.preventDefault();
        //"gör om" element till variabler, spara värdet med dem om det finns
        const fullName =document.getElementById("fullname").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;
        //skapa variabel där man kan spara felmeddelanden
        const error = document.querySelector("#errorlist");
        /*error.innerHTML. Återställs varje gång man genererar. Annars stora staplar med felmeddelanden*/
        error.innerHTML = "";
        if (fullName === ""){
            /*om input-fältet med id fullname är tomt skapas ett nytt element + text nedan som hamnar inom 
            tagg med id errorlist*/
            error.innerHTML += "<li>" + "Du glömde fylla i namn!" + "</li>";
        }
        if (phone === ""){
            error.innerHTML += "<li>" + "Du glömde fylla i telefonnummer!" + "</li>";
        } 
        if ( email === ""){
            error.innerHTML += "<li>" + "Du glömde fylla i email!" + "</li>";
        }
        if (error.innerHTML !== ""){
            return;
        }
        /*om inget är tomt: elementen med id nedan får text som skrivs in i input. Textcontent fungerar
        ungefär som innerHTML. TextContent är bara text*/
        document.getElementById("previewfullname").textContent = fullName;
        document.getElementById("previewphone").textContent =phone;
        document.getElementById("previewemail").textContent = email;
    });        
});
//radera input-fälten. När man trycker på knappen "clear" kallar man på funktionen
document.getElementById("clear").addEventListener("click", function(){
    const allInfo = document.querySelectorAll("input");
    //loopa igenom alla input fält, gör dem tom
    for (let i = 0; i < allInfo.length; i++){
        allInfo[i].value = "";
    }
/*Inlagt kort-info raderas också. Då försvinner även det som stod från början:
Namn, Telefonnummer och Epost. Kommer tillbaka om man laddar om sidan.*/
    const cardInfo = document.querySelectorAll(".card-info");
    for (let i = 0; i < cardInfo.length; i++){
        cardInfo[i].innerHTML="";
    }
})
//Ändra font. Händelsehanterare "lyssnar" efter "change". 
document.getElementById("font").addEventListener("change", function(){
    //font - en id för selection som innehåller flera option. Beroende på val = value
    const font = document.getElementById("font").value;
    /*querySelector för att välja alla med id card. 
    style.fontFamily för att ändra font-family till valet ovan*/
    document.querySelector(".card").style.fontFamily = font;
})