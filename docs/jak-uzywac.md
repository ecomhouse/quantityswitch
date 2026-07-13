# Jak używać i konfigurować

Quantity Switch ma dokładnie jedno ustawienie. Jego włączenie od razu zamienia pole ilości na
przyciski +/− wszędzie tam, gdzie moduł działa — nie ma nic więcej do skonfigurowania.

## Włącz moduł

Przejdź do `Stores > Configuration > EcomHouse Extensions > Product Quantity Switch > General`:

| Pole | Wartość |
|---|---|
| **Enable module** | `Yes` |

Kliknij **Save Config**, następnie wyczyść cache:

```bash
bin/magento cache:flush
```

## Co się zmienia

- **Strona produktu** — pole ilości obok Add to Cart zamienia się w przyciski +/−.
- **Koszyk** — każda pozycja (produkt prosty, konfigurowalny, bundle, grupowy, do pobrania,
  wirtualny) dostaje te same przyciski +/−. Kliknięcie któregokolwiek od razu aktualizuje sumy
  koszyka — bez potrzeby klikania **Update Cart**.

Obie te powierzchnie kontroluje jedna flaga **Enable module** — nie ma osobnego przełącznika
dla PDP i koszyka.

## Rozwiązywanie problemów

### Przyciski się nie pojawiają

1. Sprawdź, czy **Enable module** jest ustawione na `Yes`.
2. `bin/magento module:status EcomHouse_QuantitySwitch` powinno zwrócić `Module is enabled`.
3. Wyczyść cache i wdróż ponownie static content:

   ```bash
   bin/magento cache:flush
   bin/magento setup:static-content:deploy -f
   ```

### Przyciski są widoczne, ale nie reagują na kliknięcie

Sprawdź konsolę przeglądarki (F12) pod kątem błędów JavaScript. Najczęstsze przyczyny:

- Motyw lub inny moduł nadpisuje formularz Add to Cart lub szablon minikoszyka i usuwa
  znaczniki/hooki JS tego modułu.
- Static content nie został wdrożony ponownie po zmianie w motywie.

### Koszyk nie odświeża się automatycznie po zmianie ilości

Auto-refresh opiera się na mechanizmie section-reload Magento i formularzu aktualizacji
koszyka. Sprawdź:

- Czy aktywny motyw nadpisuje szablony `checkout.cart.item.renderers.*` lub sam plik
  `view/frontend/web/js/cart/qtychange.js`.
- Czy cache **`config`** i **`block_html`** są aktualne (`bin/magento cache:clean config
  block_html`).
- W DevTools → Network — czy wywołanie AJAX aktualizacji koszyka faktycznie się uruchamia po
  kliknięciu przycisku.

### Konflikty z niestandardowym motywem

Moduł podłącza się do natywnego elementu ilości `<input type="number" name="qty">`. Motyw, który
zastępuje pole ilości w pełni własnym komponentem, może wymagać własnej integracji — moduł nie
wykrywa automatycznie niestandardowego znacznika ilości.

## FAQ

**Czy moduł zapisuje jakieś dane?**

Nie — jedynie własne ustawienie **Enable module** w `core_config_data`. Brak nowych tabel w bazie.

**Czy mogę ograniczyć minimalną/maksymalną ilość?**

Nie przez ten moduł — limity ilości (min/max sale qty, przyrosty stanu magazynowego) to
natywne ustawienia produktu/magazynu Magento; ten moduł zmienia tylko sposób prezentacji pola
ilości.

**Czy działa ze wszystkimi typami produktów?**

Tak — nadpisanie w koszyku obejmuje produkty proste, konfigurowalne, bundle, grupowe, do
pobrania i wirtualne. Nadpisanie na PDP dotyczy formularza add-to-cart niezależnie od typu
produktu.

**Czy przyciski +/− mogą zejść poniżej 1 lub przekroczyć dostępny stan magazynowy?**

Przycisk minus zatrzymuje się na 1 po stronie klienta. Przycisk plus sam się nie ogranicza, ale
każde kliknięcie ponownie wysyła aktualizację koszyka — więc przekroczenie dostępnego stanu i
tak trafia na normalną walidację salable-quantity Magento przy tym wywołaniu AJAX, tak samo jak
wpisanie liczby bezpośrednio w pole.
