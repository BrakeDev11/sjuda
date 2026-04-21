from rest_framework import serializers
from .models import *

class EmpresaSerializer (serializers.ModelSerializer):
    class Meta:
        model = Empresa
        fields = '__all__'

class ServicioSerializer (serializers.ModelSerializer):
    class Meta:
        model = Servicio
        fields = '__all__'

class PostSerializer (serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = '__all__'

class MensajeContactoSerializer (serializers.ModelSerializer):
    class Meta:
        model = MensajeContacto
        fields = '__all__'
        extra_kwargs = {
            'email':{'required':False, 'allow_null': True,'allow_blank': True},
            'fecha':{'required':False}
        }

