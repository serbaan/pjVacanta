# Specificații Proiect — SkillScroll

## 1. Problema
Mulți studenți și tineri pierd zilnic ore întregi făcând *doomscrolling* (consum pasiv de conținut pe TikTok, Instagram Reels, etc.). Problema nu este lipsa de timp sau de curiozitate, ci faptul că aplicațiile actuale sunt optimizate pentru consum pasiv, nu pentru acțiune și progres real.

## 2. Soluția
**SkillScroll** este o aplicație web (optimizată pentru telefon / *mobile-first*) care înlocuiește scroll-ul pasiv cu un **feed de skill-uri practice** (de la jonglerie și cubul Rubik, până la noțiuni de coding, activități sportive sau abilități utile).

În loc să dea doar „like”, utilizatorii pot alege un skill, îl pot încerca în viața reală, pot posta progresul lor (cu timpul în care au învățat și dovada) și pot evalua cât de util și cât de „mișto” li se pare skill-ul.

## 3. Utilizatori țintă
* Studenți și tineri care vor să își înlocuiască pauzele de *doomscrolling* cu ceva productiv sau distractiv.
* Oameni care vor să descopere hobby-uri noi și să își urmărească progresul într-un mod gamificat.

## 4. Funcționalități MVP (pentru versiunea din 11 ianuarie)
1. **Feed pe categorii:**
   * Categorii: `Îndemânare` (Rubik, jonglerie), `Coding & Tech`, `Sport & Fizic`, `Creativitate`, `Viață practică`.
   * Fiecare card afișează: numele skill-ului, dificultatea (1–5), timpul mediu de învățare, scorul de utilitate, scorul *Cool Factor* și butonul **„Încerc și eu”**.
2. **Pagina unui Skill:**
   * Descriere scurtă + 2–3 pași rapizi de început.
   * Lista cu încercările postate de alți utilizatori (timp, notă, comentariu scurt/dovadă).
   * Formular pentru a posta propria încercare.
3. **Lista „În lucru”:**
   * Când apeși „Încerc și eu”, skill-ul intră în lista ta activă.
   * Limită de **maxim 3 skill-uri active simultan**, pentru a încuraja terminarea lor, nu doar salvarea la nesfârșit.
4. **Sistem de puncte și clasament (Leaderboard):**
   * Puncte acumulate din încercări finalizate și validări din comunitate.
   * *Streak* (zile consecutive cu activitate).
   * Badge-uri de bază (ex. *First Skill*, *Multi-disciplinary* — skill-uri încercate din 2+ categorii).

## 5. Reguli de logică și anti-trișare
Pentru a evita abuzurile și a păstra sistemul corect:
* **Punctaj ponderat pe dificultate:** Un skill greu oferă mai multe puncte decât unul rapid. Formula de bază: `Puncte = Bază × Dificultate (1–5)`.
* **Limită zilnică (Cooldown):** Pentru a preveni spam-ul (ex. 20 de postări în 5 minute), un utilizator poate primi puncte pentru **maxim 2 postări de progres pe zi**.
* **Validare minimă pentru note:** Scorurile de „Utilitate” și „Cool Factor” nu se folosesc pentru topul general până când un skill nu adună un număr minim de voturi (ex. minim 3 voturi), pentru a evita distorsiunile dintr-un singur vot.
* **Fără feed infinit:** Feed-ul afișează un număr limitat de recomandări pe sesiune, ca să nu devină o altă formă de *doomscrolling*.

## 6. Tehnologii propuse (Tech Stack)
* **Frontend:** HTML / CSS / JavaScript (sau React) — design *mobile-first*, accesibil direct din browser.
* **Stocare date:** LocalStorage / JSON sau un backend simplu (ex. Supabase / Firebase / Node.js) pentru persistența utilizatorilor și a postărilor.
* **Hosting / Deploy:** Vercel, Netlify sau GitHub Pages (pentru un link live ușor de testat).

## 7. Flux de lucru (GitHub)
* Task-urile sunt urmărite prin **GitHub Issues**.
* Dezvoltarea se face incremental, prin commit-uri mici și clare.
* La final, fișierul `README.md` va conține capturi de ecran și link-ul către aplicația live.
