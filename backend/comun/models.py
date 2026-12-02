from django.conf import settings
from django.db import models


class ModeloAuditable(models.Model):
    """Base abstracta con los campos de auditoría comunes del MVP."""

    creado_en = models.DateTimeField(auto_now_add=True)
    actualizado_en = models.DateTimeField(auto_now=True)
    creado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        editable=False,
        related_name="%(app_label)s_%(class)s_creados",
    )
    actualizado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        editable=False,
        related_name="%(app_label)s_%(class)s_actualizados",
    )

    class Meta:
        abstract = True
