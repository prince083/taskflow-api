from rest_framework import permissions

class IsAdminUser(permissions.BasePermission):
    """
    Allows access only to admin users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.role == 'admin')

class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Allow access to the object owner or an admin user.
    """
    def has_object_permission(self, request, view, obj):
        # Admin can access everything
        if request.user.role == 'admin':
            return True
        # User can only access their own objects
        return obj.user == request.user
