<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Git na Macu i VPS

- Oba urządzenia pracują na jednej gałęzi `wspolna` z `origin/wspolna`. Agent obsługuje Git za użytkownika. Nie twórz osobnych gałęzi dla urządzeń ani tematów.
- Przed pracą sprawdź `git status -sb`. W czystym katalogu na `wspolna` uruchom `git odbierz`. W nowym klonie bez tego skrótu pobierz `git fetch origin` i zaktualizuj czystą gałąź przez `git merge --ff-only --no-overwrite-ignore origin/wspolna`.
- Po zakończeniu kroku sprawdź różnice i przetestuj wynik. Zapisz w commicie wyłącznie sprawdzone pliki, bez sekretów, danych prywatnych i plików `.env`. Uruchom `git przekaz` lub w nowym klonie `git push origin wspolna:wspolna`. Potwierdź zgodność commita z GitHubem.
- Przy lokalnych zmianach lub rozbieżnej historii zachowaj obie wersje i porównaj różnice. Nie wymuszaj wysyłki, nie usuwaj pracy i nie nadpisuj plików. Sprzeczne zmiany uzgodnij z właścicielem.
- Zmiana `main` i publikacja na produkcji wymagają osobnej zgody właściciela. Nie przenoś automatycznie zmian między `wspolna` i `main`.
- To repozytorium jest publiczne. Każda wysłana gałąź jest widoczna publicznie.
