# 📝 Notes REST API

A production-ready Notes Management REST API built with Django REST Framework featuring full CRUD operations, favorite toggle functionality, and a clean frontend interface.

## ✨ Features

**Backend API**
- Create, read, update, delete notes
- Full update (PUT) and partial update (PATCH)
- Favorite/Unfavorite notes
- RESTful API design
- Django Admin integration

**Frontend**
- Clean responsive UI
- Real-time API integration
- Add, edit, delete notes
- Favorite toggle functionality

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Backend Framework | Django 6.0 |
| API Framework | Django REST Framework |
| Database | SQLite3 |
| Frontend | HTML5, CSS3, JavaScript |
| API Testing | Postman / cURL |

## 🚀 Quick Start

```bash
# Enter project directory
cd NOTES-API

# Activate virtual environment
venv\Scripts\activate          # Windows
source venv/bin/activate       # Mac/Linux

# Install dependencies
pip install django djangorestframework

# Run migrations
python manage.py makemigrations notes
python manage.py migrate

# Create admin user (optional)
python manage.py createsuperuser

# Start development server
python manage.py runserver