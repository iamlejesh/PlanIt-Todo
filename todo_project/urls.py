
from django.contrib import admin
from django.urls import path, include

from tasks.pwa import service_worker
from tasks.pwa import service_worker, assetlinks
urlpatterns = [
    path("admin/", admin.site.urls),
    path("service-worker.js", service_worker, name="service_worker"),
    path("", include("tasks.urls")),
path(".well-known/assetlinks.json", assetlinks, name="assetlinks"),
]
