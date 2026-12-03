from django.contrib import admin

from catalogo.models import (
    Acabado,
    Categoria,
    Color,
    FormatoPresentacion,
    Marca,
    Presentacion,
    Producto,
    UnidadMedida,
)
from comun.admin import AuditoriaAdminMixin


class CatalogoSimpleAdmin(AuditoriaAdminMixin, admin.ModelAdmin):
    list_display = ("nombre", "actualizado_en")
    search_fields = ("nombre",)
    readonly_fields = ("creado_en", "actualizado_en")


@admin.register(Categoria)
class CategoriaAdmin(CatalogoSimpleAdmin):
    pass


@admin.register(Marca)
class MarcaAdmin(CatalogoSimpleAdmin):
    pass


@admin.register(Color)
class ColorAdmin(CatalogoSimpleAdmin):
    pass


@admin.register(Acabado)
class AcabadoAdmin(CatalogoSimpleAdmin):
    pass


@admin.register(UnidadMedida)
class UnidadMedidaAdmin(AuditoriaAdminMixin, admin.ModelAdmin):
    list_display = ("nombre", "abreviatura", "actualizado_en")
    search_fields = ("nombre", "abreviatura")
    readonly_fields = ("creado_en", "actualizado_en")


@admin.register(FormatoPresentacion)
class FormatoPresentacionAdmin(AuditoriaAdminMixin, admin.ModelAdmin):
    list_display = ("nombre", "unidad_medida", "contenido", "actualizado_en")
    list_select_related = ("unidad_medida",)
    search_fields = ("nombre",)
    readonly_fields = ("creado_en", "actualizado_en")


@admin.register(Producto)
class ProductoAdmin(AuditoriaAdminMixin, admin.ModelAdmin):
    list_display = ("nombre", "categoria", "marca", "color", "acabado", "activo")
    list_filter = ("activo", "categoria", "marca", "color", "acabado")
    list_select_related = ("categoria", "marca", "color", "acabado")
    search_fields = ("nombre",)
    readonly_fields = ("creado_en", "actualizado_en")


@admin.register(Presentacion)
class PresentacionAdmin(AuditoriaAdminMixin, admin.ModelAdmin):
    list_display = (
        "sku",
        "producto",
        "formato_presentacion",
        "precio_venta",
        "stock_minimo",
        "activo",
    )
    list_filter = ("activo", "formato_presentacion", "producto__categoria", "producto__marca")
    list_select_related = ("producto", "formato_presentacion")
    search_fields = ("sku", "codigo_barras", "producto__nombre")
    readonly_fields = ("creado_en", "actualizado_en")
