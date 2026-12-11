
from opentelemetry import trace

from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import (
    SimpleSpanProcessor,
    ConsoleSpanExporter,
)


def configure_tracing(service_name: str):
    """
    Configure OpenTelemetry for a microservice.

    Each microservice gets its own service.name
    and exports traces to its terminal.
    """

    resource = Resource.create({
        "service.name": service_name,
        "service.version": "1.0.0",
        "deployment.environment": "development",
    })

    provider = TracerProvider(resource=resource)

    # Export spans immediately to the console.
    processor = SimpleSpanProcessor(
        ConsoleSpanExporter()
    )

    provider.add_span_processor(processor)

    # Register the provider for this application process.
    trace.set_tracer_provider(provider)

    return trace.get_tracer(service_name)
