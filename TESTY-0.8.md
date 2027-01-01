# NotatkiPRO 0.8 – integracja z 0.7

## Zachowanie istniejących danych
- Ten sam klucz localStorage: `notatkipro-v01`, książki i notatki zachowują identyfikatory.
- Nie wykonujemy migracji destrukcyjnej. Dane rozszerzeń w opcjonalnym polu `extra`.
- Biblioteka PDF, baza `notatkipro-pdf`, adnotacje i okładki są zachowane.
- Nagrania w oddzielnej lokalnej bazie IndexedDB. Kopia JSON obejmuje notatki i nagrania; PDF nadal mają oddzielną bibliotekę i indywidualny eksport.
- PIN/hasło szyfruje treść całej notatki AES-GCM/PBKDF2. Zablokowane notatki nie są przeszukiwane. Odblokowanie zdejmuje ochronę; można ją ponownie ustawić. Zabezpieczanie notatek z nagraniami jest blokowane, aby nie zostawić nagrań w jawnej formie. PDF z biblioteki nie są szyfrowane.
- OCR wykorzystuje dostępne API urządzenia albo lokalne obliczenia Tesseract (PL/EN). Pierwsze uruchomienie wymaga pobrania zasobów. Odręczne pismo może zostać rozpoznane słabo.
- PWA cache'uje powłokę i używane biblioteki z określonych CDN. Pierwsze przejście do PDF/OCR wymaga internetu. Automatyczna korekcja perspektywy zdjęć oraz pełny renderer LaTeX i synchronizacja w chmurze pozostają do rozbudowy.

## Wykonane testy
- Node: składnia skryptów i service worker.
- Kontrola HTML: ID elementów, brak duplikatów.
- Testy jednostkowe: kompatybilność zapisu 0.7, zachowanie starej treści, tagi/działy/OCR, szyfrowanie/odszyfrowanie, złe hasło, walidacja kopii.

## Przed publikacją – testy manualne
1. Otworzyć 0.7, stworzyć zeszyt, tekst i PDF z adnotacją, wyeksportować kopię.
2. Otworzyć 0.8 na odrębnej instancji testowej z kopią. Zweryfikować zeszyt, okładkę, tekst, PDF, filtry i wyszukiwanie.
3. Na iPadzie Safari: pióro, gest dotykowy w trybie rysika, marker, gumka, cofanie, nowa strona, kanwa oraz eksport.
4. Na Android/Windows: nagrać audio, dodać znacznik, zamknąć/otworzyć aplikację, sprawdzić odtwarzanie.
5. Sprawdzić OCR polskiego wydruku i PDF z tekstem, po pobraniu zasobów odłączyć sieć i ponowić próbę.
6. Zaszyfrować testową notatkę, ponownie uruchomić aplikację, sprawdzić błędny/poprawny PIN i kopię zapasową.
7. Zweryfikować PWA offline, przełączanie motywu oraz kopię/odtworzenie notatek z nagraniami.

Nie wykonano testów przeglądarkowych ani testów na fizycznym iPadzie/Androidzie w środowisku roboczym.
