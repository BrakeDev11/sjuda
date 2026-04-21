from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Empresa, Servicio , Post ,  MensajeContacto
from .serializers import (
    EmpresaSerializer,ServicioSerializer,PostSerializer,MensajeContactoSerializer
)

#___________________ EMPRESA ___________________

class EmpresaView(APIView):
    def get(self,request):
        empresa = Empresa.objects.first()
        serializer = EmpresaSerializer(empresa)
        return Response(serializer.data)

#___________________ SERVICIO ___________________

class ServicioListView(APIView):
    def get(self,request):
        servicios = Servicio.objects.all()
        serializer = ServicioSerializer(servicios, many= True)
        return Response(serializer.data)
    

#___________________ POST ___________________

class PostListView(APIView):
    def get(self,request):
        posts = Post.objects.all().order_by('-fecha')
        serializer = PostSerializer(posts, many = True)
        return Response(serializer.data)

class PostDetailView(APIView):
    def get(self,request,pk):
        try:
            post = Post.objects.get(pk=pk)
        except Post.DoesNotExist:
            return Response({"error": "Post no encontrado"}, status=404)
        
        serializer = PostSerializer(post)
        return Response(serializer.data)

#___________________ MENSAJE ___________________

class MensajeContactoView(APIView):
    def post(self,request):
        serializer = MensajeContactoSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response({"Mensaje":"Mensaje Enviado correctamente"}, status=201)
        
        return Response(serializer.errors, status=400)
