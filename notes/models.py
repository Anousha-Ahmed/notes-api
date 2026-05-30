from django.db import models

class Notes(models.Model):
    title = models.CharField(max_length=200) 
    content = models.TextField()
    isFav = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.title} ({self.content})"