# Structură Proiect

Codul sursă este organizat pentru simplitate și claritate.

## Fișiere Principale

### `index.html`
Punctul de intrare în aplicație. Conține structura de bază a paginii, importurile de fonturi și containerele pentru rutele dinamice.

### `styles.css`
Fișierul de stiluri care definește aspectul vizual al aplicației. Include variabile CSS pentru culori și fonturi, asigurând o temă consistentă.

### `app.js`
Inima aplicației. Gestionează:
* Rutarea (SPA - Single Page Application).
* Randarea dinamică a paginilor (Home, Products, Account).
* Logica coșului de cumpărături.
* Gestionarea stării (state management).

### `data.js`
Baza de date locală. Conține lista de produse (cafele și patiserie) sub forma unui array de obiecte JSON. Fiecare produs are ID, nume, preț, descriere și imagine.

## Fluxul de Date

1. La încărcare, `app.js` citește datele din `data.js`.
2. Starea inițială (`state`) este definită.
3. Funcția `render()` este apelată pentru a afișa conținutul corespunzător rutei curente.
4. Interacțiunile utilizatorului (click-uri) actualizează starea și redeclanșează `render()`.
