# HireOrbit Institute

Separated Django + React website scaffold for a training institute landing page.

## Structure

- `backend/` - Django API, modular apps, Channels WebSocket support
- `frontend/` - React/Vite frontend, separated feature modules
- `image.png` - original visual reference

## Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

API routes:

- `GET /api/health/`
- `GET /api/site-content/`
- `POST /api/contact-requests/`
- `ws://127.0.0.1:8000/ws/stats/`

### Contact Form Email

The contact form saves every lead in the database and sends the lead details by email.

For local free testing, keep this in `backend/.env`:

```env
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
LEAD_NOTIFICATION_EMAIL=owner@example.com
```

For real email delivery with Gmail, create a Gmail App Password and use:

```env
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=yourgmail@gmail.com
EMAIL_HOST_PASSWORD=your-16-character-app-password
DEFAULT_FROM_EMAIL=yourgmail@gmail.com
LEAD_NOTIFICATION_EMAIL=yourgmail@gmail.com
```

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Website paths:

- `/`
- `/courses`
- `/placements`
- `/about`
- `/testimonials`
- `/contact`

For production hosting, configure all frontend paths to serve `frontend/dist/index.html`, while `/api/*` and `/ws/*` should go to the Django backend.

The React app expects the backend at `http://127.0.0.1:8000` by default. Override with:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_WS_BASE_URL=ws://127.0.0.1:8000
```
# hire_orbit
