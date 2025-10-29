# Labbgrund till Moment 4 i kursen DT084G, Introduktion till programmering i JavaScript

## Laboration moment 4

## Moa Brunemo, mobr2500
Laborationen går ut på att skapa DOM-kod som ska låta användare:
1. Mata in namn, epost och sitt telefonnummer i ett formulär.
2. Klick av knappen Generera kort ska informationen ovan visas på kortet ovanför formuläret.
3. Det ska finnas möjlighet att välja typsnitt.
4. Är något fält inte ifyllda kommer ett felmeddelande. Dessa fel ska lagras i en array och skrivas ut var och ett till en lista (ul).
5. Användare ska kunna rensa formulär och felmeddelande genom att klicka "Rensa"

### Text-input

Började med att försöka få text inskriven i input fälten att, vid tryck på knappen "Generera visitkort", hamna på kortet på samma sida. 

- Hämtade knapp "generate" då allt rör sig kring den. Lade till addEventListener - ska lyssna efter "click".
- Tog fram alla input fält (fullname, phone, email) och gjorde variabler av dem som gick att jobba med.
- const error = platsen där felmeddelanden placeras.
- if - kontrollerade så att input-fält inte var tomma. Samt vart det skickades felmeddelande.
- sista if - om ingen if är tom så går koden vidare.
- Hämta element via id där input text ska placeras (t.ex. previewfullname). 

### Radera/Delete input
Ville att både input fält och texten placerat på kortet skulle raderas. Fick klura lite.

- Hämtade knapp som ska radera innehåll ("clear"). Lade till addEventListener, ska lyssna efter ett "click".
- Gjorde variabel av input class namn, hämtade alla till en nodelist.
- En for loop för att loopa igenom alla input. Då det är en nodelist kan man loopa genom längden (allInfo.length)
- Skrev att input = "";

Nästan samma sak med information på kortet. Vet inte riktigt varför varken value eller length fungerar på samma vis som för ovan. Provade innerHTML som verkade fungera - skriver över det som div har med "tomt". 

- Samma steg ovan fram till utskrift. Variabel för kortets info är cardInfo.
- skrev cardInfo[i].innerHTML = "";

Det som hände här var att det som står på kortet sen innan (Namn, Epost, Telefon) också försvinner. Laddar man om sidan kommer det dock tillbaka.

### Byt font
- Hämtade via id "font". Lade till event-listener - ska "lyssna" efter en "change".
- Skapade en variabel font: värdet från det val ur font man gör.
- Därefter lägga till style.fontFamily (ändra css på utvalt mål, detta fall kortet med class "card"). style.fontFamily = font; <-- Detta gör att stilen blir det val man gjorde från listan.