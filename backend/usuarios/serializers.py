from rest_framework import serializers

from usuarios.models import Usuario


class UsuarioSerializer(serializers.ModelSerializer):
    """Datos del usuario autenticado y sus roles."""

    nombre = serializers.SerializerMethodField()
    roles = serializers.SerializerMethodField()

    class Meta:
        model = Usuario
        fields = (
            "id",
            "username",
            "nombre",
            "email",
            "is_active",
            "is_superuser",
            "roles",
        )
        read_only_fields = fields

    def get_nombre(self, usuario: Usuario) -> str:
        return usuario.get_full_name().strip()

    def get_roles(self, usuario: Usuario) -> list[str]:
        return list(usuario.groups.order_by("name").values_list("name", flat=True))
