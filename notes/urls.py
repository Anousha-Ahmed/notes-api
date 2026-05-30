from django.urls import path
from .views import NotesView, NotesDetailView

urlpatterns = [
    path('notes/', NotesView.as_view(), name='notes-list'),
    path('notes/<int:pk>/', NotesDetailView.as_view(), name='notes-details'),
]