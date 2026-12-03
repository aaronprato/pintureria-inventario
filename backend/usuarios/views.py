from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from usuarios.serializers import UsuarioSerializer


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    """Devuelve los datos del usuario autenticado y sus roles."""
    return Response(UsuarioSerializer(request.user).data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    """Invalida el refresh token recibido.

    Es idempotente: un token inválido, expirado o ya revocado también responde
    204 para que el cliente pueda cerrar la sesión local sin bloqueos.
    """
    datos = request.data if isinstance(request.data, dict) else {}
    refresh = datos.get("refresh")

    if isinstance(refresh, str) and refresh.strip():
        try:
            RefreshToken(refresh).blacklist()
        except (TokenError, TypeError, ValueError):
            pass

    return Response(status=204)
