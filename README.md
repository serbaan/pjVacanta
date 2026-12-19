# SkillScroll 🚀

**Înlocuiește doomscrolling-ul cu progres real.**

SkillScroll este o aplicație web *mobile-first* (PWA) gândită să transforme pauzele pierdute pe rețele sociale în încercări reale de a învăța skill-uri noi — de la cubul Rubik și jonglerie, până la automatizări în Bash, sport sau abilități practice.

🔗 **Live Demo:** https://serbaan.github.io/pjVacanta/  
📄 **Specificații tehnice:** Vezi [spec.md](./spec.md)

## ✨ Funcționalități principale
* **Feed limitat anti-doomscrolling:** Recomandări organizate pe categorii (`Îndemânare`, `Coding`, `Sport`, `Creativitate`, `Practic`), cu căutare rapidă și limită pe sesiune.
* **Lista „În lucru” (max. 3 active):** Forțează concentrarea pe finalizare, nu pe salvarea la nesfârșit.
* **Cronometru de sesiune integrat:** Urmărești direct timpul petrecut exersând.
* **Sistem de gamificare & anti-trișare:**
  * Punctaj ponderat în funcție de dificultate (`10 × dificultate`).
  * **Limită zilnică (Cooldown):** maxim 2 postări punctate/zi pentru a preveni spam-ul.
  * Validare minimă de voturi înainte de afișarea scorului de utilitate.
* **Profil, Niveluri, Streak & Badge-uri:** Urmărește progresul și clasamentul săptămânal.
* **Instalabilă pe telefon (PWA):** Poate fi adăugată direct pe ecranul principal din browser.

## 🛠️ Tehnologii folosite
* HTML5, CSS3 (design modern *mobile-first*, glassmorphism)
* JavaScript (ES6+, persistență locală cu `localStorage`)
* Web App Manifest (suport PWA)
* GitHub Pages (hosting live)

## 📌 Workflow GitHub
Proiectul a fost construit incremental, urmărind **Issues** pentru fiecare funcționalitate și documentând specificațiile în `spec.md`.
