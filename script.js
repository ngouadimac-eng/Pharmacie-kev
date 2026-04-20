
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('ordonnanceForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const nom = document.getElementById('userName').value;
            const numero = "242066442589"; 
            const texte = encodeURIComponent("Bonjour Pharmacie Kev, je suis " + nom + ". Je souhaite envoyer une ordonnance.");
            window.location.href = "https://wa.me/" + numero + "?text=" + texte;
        });
    }
});

