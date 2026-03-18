from rest_framework import viewsets, permissions
from .models import Task
from .serializers import TaskSerializer
from core.permissions import IsOwnerOrAdmin

class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for handling Task CRUD.
    - Admin sees all tasks.
    - User sees only their own tasks.
    """
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Task.objects.all()
        return Task.objects.filter(user=user)

    def perform_create(self, serializer):
        # The user is automatically set in the serializer.create,
        # but double-checking here.
        serializer.save(user=self.request.user)
