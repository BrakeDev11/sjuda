from django.urls import path
from .views import (EmpresaView,ServicioListView,PostListView,PostDetailView,MensajeContactoView)

urlpatterns = [
    path('empresa/', EmpresaView.as_view(), name='empresa-info'),
    path('servicios/', ServicioListView.as_view(), name='servicios-list'),
    path('blog/', PostListView.as_view(), name='posts-list'),
    path('blog/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('contacto/', MensajeContactoView.as_view(), name='contacto'),
]

