from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import exceptions

from comun.errors import ErrorNegocio
from config.exceptions import manejador_excepciones


def test_error_de_negocio_conserva_su_codigo():
    error = ErrorNegocio(
        "No hay existencia suficiente.",
        codigo="stock_insuficiente",
        detalles={"presentacion": "SKU-001"},
    )

    respuesta = manejador_excepciones(error, {})

    assert respuesta.status_code == 400
    assert respuesta.data == {
        "error": {
            "codigo": "stock_insuficiente",
            "mensaje": "No hay existencia suficiente.",
            "detalles": {"presentacion": "SKU-001"},
        }
    }


def test_validation_error_de_django_se_traduce():
    error = DjangoValidationError({"cantidad": ["La cantidad debe ser mayor que cero."]})

    respuesta = manejador_excepciones(error, {})

    assert respuesta.status_code == 400
    assert respuesta.data["error"]["codigo"] == "validacion"
    assert respuesta.data["error"]["detalles"] == {
        "cantidad": ["La cantidad debe ser mayor que cero."]
    }


def test_error_no_controlado_no_expone_detalles_internos():
    respuesta = manejador_excepciones(ValueError("fallo interno"), {})

    assert respuesta.status_code == 500
    assert respuesta.data["error"]["codigo"] == "error_interno"
    assert "fallo interno" not in respuesta.data["error"]["mensaje"]


def test_permiso_denegado_de_drf():
    respuesta = manejador_excepciones(exceptions.PermissionDenied(), {})

    assert respuesta.status_code == 403
    assert respuesta.data["error"]["codigo"] == "sin_permiso"
