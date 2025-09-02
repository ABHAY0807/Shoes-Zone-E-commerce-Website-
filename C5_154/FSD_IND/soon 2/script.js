document.addEventListener('DOMContentLoaded', () => {
    const filterButton = document.querySelector('.filters button');
    const sortSelect = document.querySelector('.filters select');
    
    filterButton.addEventListener('click', () => {
        // Functionality for filtering products
        alert('Filter button clicked');
    });
    
    sortSelect.addEventListener('change', () => {
        // Functionality for sorting products
        alert('Sorted by: ' + sortSelect.value);
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.learn-more');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            alert('I am weird, I am a limited edition.');
        });
    });
});

// JavaScript code to handle Add to Cart button clicks
document.addEventListener('DOMContentLoaded', (event) => {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            alert('I am weird, I am a limited edition.');
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const contactButton = document.querySelector('.contact-button');
    const startCustomizingButton = document.querySelector('.start-customizing');

    contactButton.addEventListener('click', () => {
        window.open('https://api.whatsapp.com/send?phone=9033032288', '_blank');
    });

    startCustomizingButton.addEventListener('click', () => {
        alert('Start customizing your shoes!');
    });
});

let activeAccordion = null;
function toggleAccordion(id) {
    const content = document.getElementById(id);
    if (activeAccordion && activeAccordion !== content) {
        activeAccordion.style.display = "none";
    }
    if (content.style.display === "block") {
        content.style.display = "none";
    } else {
        content.style.display = "block";
    }
    activeAccordion = content;
}
