
from pathlib import Path

from django.conf import settings
from django.http import FileResponse, Http404


def service_worker(request):
    worker_path = (
        Path(settings.BASE_DIR)
        / "tasks"
        / "static"
        / "tasks"
        / "js"
        / "service-worker.js"
    )

    if not worker_path.is_file():
        raise Http404("Service worker not found")

    response = FileResponse(
        worker_path.open("rb"),
        content_type="application/javascript",
    )

    response["Service-Worker-Allowed"] = "/"
    response["Cache-Control"] = "no-cache"

    return response
