function showAlert() {
    alert("Hello! This is a basic interactive alert.");
}

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("myButton");
    if (button) {
        button.addEventListener("click", showAlert);
    } else {
        console.error("Element with ID 'myButton' not found.");
    }

    const interactiveButton = document.getElementById('interactiveButton');
    if (interactiveButton) {
        interactiveButton.addEventListener('click', () => {
            document.getElementById('message').textContent = 'Button clicked!';
        });
    } else {
        console.error("Element with ID 'interactiveButton' not found.");
    }

    const dropdown = document.getElementById('dropdown');
    if (dropdown) {
        dropdown.addEventListener('change', (event) => {
            document.getElementById('dropdownMessage').textContent = `You selected: ${event.target.value}`;
        });
    } else {
        console.error("Element with ID 'dropdown' not found.");
    }

    const modal = document.getElementById('modal');
    const openModalButton = document.getElementById('openModal');
    const closeModalButton = document.getElementById('closeModal');

    if (modal && openModalButton && closeModalButton) {
        openModalButton.addEventListener('click', () => {
            modal.style.display = 'block';
        });

        closeModalButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    } else {
        console.error("Modal elements not found.");
    }

    const form = document.getElementById('myForm');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('name').value;
            document.getElementById('formMessage').textContent = `Hello, ${name}!`;
        });
    } else {
        console.error("Element with ID 'myForm' not found.");
    }
});