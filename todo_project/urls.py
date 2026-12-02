
from django.contrib import admin
from django.urls import path, include

from tasks.pwa import service_worker

urlpatterns = [
    path("admin/", admin.site.urls),
    path("service-worker.js", service_worker, name="service_worker"),
    path("", include("tasks.urls")),
]
