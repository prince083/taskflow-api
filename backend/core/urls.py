"""core URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
   openapi.Info(
      title="TaskFlow Enterprise API",
      default_version='v1.0.0',
      description=(
          "Comprehensive Task Management API with Role-Based Access Control (RBAC).\n\n"
          "### 🔐 Authentication\n"
          "This API uses JWT (JSON Web Tokens). Obtain tokens from the `/auth/login/` endpoint. "
          "Use the 'Authorize' button with the format: `Bearer <your_token>`.\n\n"
          "### 👥 User Roles\n"
          "- **Admin**: Global access to all tasks and user profiles.\n"
          "- **User**: Manage personal tasks only."
      ),
      contact=openapi.Contact(email="support@taskflow.com"),
      license=openapi.License(name="Private License"),
   ),
   public=True,
   permission_classes=(permissions.AllowAny,),
)

urlpatterns = [
    path('admin/', admin.site.name == 'default' and admin.site.urls or admin.site.urls),
    
    # API Versioned URLs
    path('api/v1/', include('api.v1.urls')),
    
    # Swagger Documentation
    path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    path('redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
]
