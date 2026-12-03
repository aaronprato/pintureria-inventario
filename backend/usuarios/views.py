from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from usuarios.serializers import UsuarioSerializer


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    """Devuelve los datos del usuario autenticado y sus roles."""
    return Response(UsuarioSerializer(request.user).data)
