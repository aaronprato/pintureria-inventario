"""Rutas de la API del MVP."""

from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from config.views import salud
from usuarios.views import logout, me

urlpatterns = [
    path("salud/", salud, name="salud"),
    path("auth/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("auth/me/", me, name="auth_me"),
    path("auth/logout/", logout, name="auth_logout"),
]
