// Esperem a que tot l'HTML estigui carregat abans d'executar el codi
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efecte d'ombra a la barra de navegació al fer scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Si baixem més de 50 píxels, afegim una ombra més forta
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            // Si estem a dalt de tot, l'ombra és molt subtil
            header.style.boxShadow = '0 1px 15px rgba(0,0,0,0.05)';
        }
    });

    // 2. Simulació d'enviament del formulari de contacte
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (esdeveniment) => {
            // Evitem que el formulari recarregui la pàgina web per defecte
            esdeveniment.preventDefault(); 
            
            // Mostrem un missatge d'èxit a l'usuari
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo lo antes posible.');
            
            // Netegem els camps del formulari perquè quedi buit de nou
            contactForm.reset(); 
        });
    }
});