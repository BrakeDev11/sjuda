from django.db import models

#-------------------------------------------------
#MODELO: IMFORMACIÓN DE LA EMPRESA
#-------------------------------------------------

class Empresa (models.Model):
    nombre = models.CharField(max_length=200)
    descripcion = models.TextField()
    mision = models.TextField()
    vision = models.TextField()
    imagen_portada = models.ImageField(upload_to='empresa/')

    def __str__(self):
        return self.nombre

#-------------------------------------------------
#MODELO: IMFORMACIÓN DE LA SERVICIO
#-------------------------------------------------

class Servicio (models.Model):
    titulo = models.CharField( max_length=200)
    descripcion = models.TextField()
    icono =models.CharField(max_length=50,blank=True)

    def __str__(self):
        return self.titulo


#-------------------------------------------------
#MODELO: IMFORMACIÓN DE LA BLOG
#-------------------------------------------------

class Post ( models.Model):
    titulo = models.CharField(max_length=200)
    contenido = models.TextField()
    imagen = models.ImageField(upload_to='block/', null=True, blank=True)
    fecha = models.DateTimeField(auto_now_add=False)

    def __str__(self):
        return self.titulo
    
#-------------------------------------------------
#MODELO: IMFORMACIÓN DE LA CONTACTO
#-------------------------------------------------

class MensajeContacto (models.Model):
    nombre = models.CharField(max_length=200)
    email = models.EmailField(blank=True,null=True)
    mensaje = models.TextField()
    fecha = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Mensaje de {self.nombre} - {self.fecha.strftime('%Y-%m-%d')}"
    
