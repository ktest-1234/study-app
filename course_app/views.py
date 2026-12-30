from rest_framework.viewsets import ModelViewSet
from rest_framework.renderers import JSONRenderer
from rest_framework.status import HTTP_201_CREATED, HTTP_200_OK
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Course
from .serializer import CourseSerializer
from json import dumps, loads

def to_json_string(model_serializer):
    return JSONRenderer().render(model_serializer.data).decode('utf-8')

class CourseViewSet(ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def create(self, request, *args, **kwargs):
        super().create(request, *args, **kwargs)

        return Response({
            "message":"Course successfully created"
        }, status=HTTP_201_CREATED)

    @action(detail=False, methods=["post"])
    def search_relevant(self, request, *args, **kwargs):
        
        title = request.data.get("title")
        category = request.data.get("category")
        description = request.data.get("description")

        if isinstance(title, str): title = title.lower()
        if isinstance(category, str): category = category.lower()
        if isinstance(description, str): description = description.lower()

        courses = Course.objects.all()
        filtered_courses = []

        if not any([title, category, description]):
            return Response({
                "courses":dumps([loads(to_json_string(CourseSerializer(c))) for c in courses])
            }, status=HTTP_200_OK)
        
        
        for course in courses:
            if (title and (title in course.title.lower())) or \
               (category and (category in course.category.lower())) or \
               (description and (description in course.description.lower())):
                course_serializer = CourseSerializer(course)
                filtered_courses.append(loads(to_json_string(course_serializer)))

        return Response({
            "courses":dumps(filtered_courses),
            "message":"Found relevant courses",
        }, status=HTTP_200_OK)

