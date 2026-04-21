from django.contrib import admin
from .models import Empresa, Servicio, Post, MensajeContacto

admin.site.register(Empresa)
admin.site.register(Servicio)
admin.site.register(Post)
admin.site.register(MensajeContacto)