class AuditoriaAdminMixin:
    """Asigna el usuario autenticado a los campos de auditoría."""

    def save_model(self, request, obj, form, change):
        if not change or obj.creado_por_id is None:
            obj.creado_por = request.user
        obj.actualizado_por = request.user
        super().save_model(request, obj, form, change)
