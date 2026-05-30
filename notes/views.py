from django.shortcuts import render
from .models import Notes
from .serializers import NotesSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404 

class NotesView(APIView):
    def get(self, request):
        notes = Notes.objects.all()
        serializer = NotesSerializer(notes, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = NotesSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class NotesDetailView(APIView):
    def get(self, request, pk):
        note = Notes.objects.get(id=pk)
        serializer = NotesSerializer(note)
        return Response(serializer.data)
    
    def put(self, request, pk):
        note = Notes.objects.get(id=pk)
        serializer = NotesSerializer(note, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

    def patch(self, request, pk):
        note = Notes.objects.get(id=pk)
        serializer = NotesSerializer(note, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

    def delete(self, request, pk):
        note = get_object_or_404(Notes, id=pk)
        note.delete()
        return Response({"message": "Deleted successfully"})