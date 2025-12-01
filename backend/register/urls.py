from django.urls import path
from.import views
urlpatterns = [
    path("data/",views.registerdata),
    path("login/",views.login),
    path("file/",views.File),
    path("get/",views.Getalldata),
    path("del/",views.deletedata),
    path("update/",views.updatedata),
]