// Admin Login Handler
document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;
    const rememberMe = document.getElementById('rememberAdmin').checked;

    // Clear previous errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';

    // Validate inputs
    if (!email) {
        document.getElementById('emailError').textContent = 'Email is required';
        return;
    }

    if (!password) {
        document.getElementById('passwordError').textContent = 'Password is required';
        return;
    }

    // Show loading state
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="spinner"></div> Logging in...';

    try {
        // Define API URL (in case api-client.js didn't load)
        const API_BASE_URL = 'http://localhost/nyumba-find-backend';

        // Call API directly
        const response = await fetch(`${API_BASE_URL}/admin-login.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            // Store admin session
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminUser', JSON.stringify(data.user));
            localStorage.setItem('adminRole', data.user.role || 'admin');
            localStorage.setItem('adminId', data.user.id);

            // Store remember me preference
            if (rememberMe) {
                localStorage.setItem('rememberAdmin', 'true');
                localStorage.setItem('adminEmail', email);
            }

            // Show success message
            document.getElementById('successMessage').classList.add('show');

            // Redirect to admin dashboard
            // Redirect to admin dashboard
            // Redirect to admin dashboard
            // Redirect to admin dashboard
            // Redirect to admin dashboard
            setTimeout(() => {
                // Ensure we go to admin-dashboard.html in the same directory
                const url = new URL(window.location);
                url.pathname = url.pathname.replace('admin-login.html', 'admin-dashboard.html');
                window.location.href = url.toString();
            }, 1500);
        } else {
            // Handle login failure
            const errorMessage = data.message || 'Invalid email or password';

            if (data.errorField === 'email') {
                document.getElementById('emailError').textContent = errorMessage;
            } else if (data.errorField === 'password') {
                document.getElementById('passwordError').textContent = errorMessage;
            } else {
                document.getElementById('emailError').textContent = errorMessage;
            }

            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('emailError').textContent = 'Connection error. Please try again.';

        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
});

// Check for remembered admin email
window.addEventListener('DOMContentLoaded', () => {
    const rememberAdmin = localStorage.getItem('rememberAdmin');
    const adminEmail = localStorage.getItem('adminEmail');

    if (rememberAdmin === 'true' && adminEmail) {
        document.getElementById('adminEmail').value = adminEmail;
        document.getElementById('rememberAdmin').checked = true;
    }
});