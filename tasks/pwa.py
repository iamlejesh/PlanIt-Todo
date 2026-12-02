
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

from django.http import JsonResponse


def assetlinks(request):
    data = [
        {
            "relation": [
                "delegate_permission/common.handle_all_urls"
            ],
            "target": {
                "namespace": "android_app",
                "package_name": "com.onrender.planit_todo.twa",
                "sha256_cert_fingerprints": [
                    "4B:9E:9C:F1:CD:F6:11:B0:FD:04:7E:C4:B6:86:17:8B:D0:D7:A6:8E:78:80:6A:1F:C1:58:A4:6F:C4:31:08:D7"
                ]
            }
        }
    ]

    return JsonResponse(data, safe=False)
