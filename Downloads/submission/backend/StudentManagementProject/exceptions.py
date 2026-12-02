import logging

from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


def api_exception_handler(exc, context):
    """DRF errors keep their status/body; anything unexpected becomes a safe JSON 500."""
    response = exception_handler(exc, context)
    if response is None:
        logger.exception("Unhandled API error", exc_info=exc)
        return Response({"detail": "An unexpected server error occurred."}, status=500)
    return response


def json_not_found(request, exception=None):
    return JsonResponse({"detail": "Not found."}, status=404)
