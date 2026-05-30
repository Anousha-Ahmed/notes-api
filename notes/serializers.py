from rest_framework import serializers
from .models import Notes

class NotesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notes
        fields = '__all__'























        # obj => json = get
        # json => obj = post
        #class k andr method hota hai or bahir function