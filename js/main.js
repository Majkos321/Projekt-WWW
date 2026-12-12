// Chwyt — skrypty

// Walidacja formularza kontaktowego (wzorzec z dokumentacji Bootstrapa)
const formularz = document.querySelector('#formularz');

if (formularz) {
    formularz.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!formularz.checkValidity()) {
            formularz.classList.add('was-validated');
            // fokus na pierwsze błędne pole — ważne dla czytników ekranu
            formularz.querySelector(':invalid').focus();
            return;
        }

        // brak backendu — pokazujemy tylko potwierdzenie
        const toast = bootstrap.Toast.getOrCreateInstance(document.querySelector('#potwierdzenie'));
        toast.show();
        formularz.reset();
        formularz.classList.remove('was-validated');
    });
}
