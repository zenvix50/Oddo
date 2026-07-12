import time
import logging
from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.responses import Response

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("activity_logger")

class ActivityLoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        start_time = time.time()
        
        # Log request details
        client_ip = request.client.host if request.client else "unknown"
        logger.info(f"Incoming: {request.method} {request.url.path} from {client_ip}")
        
        try:
            response = await call_next(request)
            
            process_time = (time.time() - start_time) * 1000
            # Log response details
            logger.info(
                f"Outgoing: {request.method} {request.url.path} - "
                f"Status: {response.status_code} - Duration: {process_time:.2f}ms"
            )
            return response
        except Exception as exc:
            process_time = (time.time() - start_time) * 1000
            logger.error(
                f"Failed: {request.method} {request.url.path} - "
                f"Error: {str(exc)} - Duration: {process_time:.2f}ms"
            )
            raise exc
