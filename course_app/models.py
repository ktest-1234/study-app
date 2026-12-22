from django.db import models


# Create your models here.
class Course(models.model):
    title = models.TextField(max_length=10, null=False)
    description = models.TextField(max_length=30, null=False)
    category = models.TextField(max_length=10, null=False)
    bg_color = models.CharField(max_length=7)
    lessons_completed = models.IntegerField()
    total_lessons = models.IntegerField()
    icon = models.ImageField(upload_to='courses/', blank=True, null=True)