from django.urls import path, include

urlpatterns = [
    # Auth and User APIs
    path('', include('users.urls')),
    
    # Task APIs
    path('', include('tasks.urls')),
]
