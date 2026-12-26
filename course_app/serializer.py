from rest_framework.serializers import ModelSerializer, Serializer
from rest_framework.response import Response
from .models import Course

class CourseSerializer(ModelSerializer):
    class Meta:
        model = Course
        fields = ("id", "title", "description", "category", "bg_color", "lessons_completed", "total_lessons", "icon")

    def create(self, validated_data):
        created_model = self.Meta.model.objects.create(**validated_data)
        created_model.save()


