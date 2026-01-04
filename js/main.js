document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const modal = document.getElementById('visit-modal');
    const openBtn = document.getElementById('register-btn');
    const closeBtn = document.querySelector('.close');
    const form = document.getElementById('visit-form');
    const qrSourceInput = document.getElementById('qr_source');

    // 1. Handle QR Source from URL
    const urlParams = new URLSearchParams(window.location.search);
    const qrSource = urlParams.get('qr_source') || 'general';
    if (qrSourceInput) {
        qrSourceInput.value = qrSource;
    }

    // 2. Modal Logic
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            modal.style.display = "block";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = "none";
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    // 3. Form Submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;

            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';

            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Add user agent
            data['user_agent'] = navigator.userAgent;

            // Prepare params for Google Apps Script (doPost handles e.parameter)
            const params = new URLSearchParams();
            for (const key in data) {
                params.append(key, data[key]);
            }

            // REPLACE THIS URL WITH YOUR DEPLOYED GOOGLE APPS SCRIPT WEB APP URL
            const SCRIPT_URL = 'YOUR_WEB_APP_URL';

            if (SCRIPT_URL === 'YOUR_WEB_APP_URL') {
                alert('Por favor configure la URL del Google Apps Script en js/main.js');
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                return;
            }

            fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Important for Google Apps Script
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: params
            })
            .then(() => {
                // Since mode is no-cors, we can't read the response, but we assume success if no network error
                alert('¡Registro exitoso! Gracias por visitarnos.');
                form.reset();
                modal.style.display = "none";
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Hubo un error al enviar el registro. Por favor intente nuevamente.');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            });
        });
    }
});
