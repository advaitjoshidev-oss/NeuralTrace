
from opentelemetry import trace

from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider

from opentelemetry.sdk.trace.export import BatchSpanProcessor

from opentelemetry.exporter.otlp.proto.http.trace_exporter import (
    OTLPSpanExporter
)


def configure_tracing(service_name: str):
    """
    Configure OpenTelemetry and send traces
    to the centralized NeuralTrace Collector.
    """

    resource = Resource.create({
        "service.name": service_name,
        "service.version": "1.0.0",
        "deployment.environment": "development",
    })

    provider = TracerProvider(resource=resource)

    # Send traces to the local OpenTelemetry Collector
    exporter = OTLPSpanExporter(
        endpoint="http://127.0.0.1:4318/v1/traces"
    )

    # Batch spans before export
    processor = BatchSpanProcessor(exporter)

    provider.add_span_processor(processor)

    # Register tracing provider
    trace.set_tracer_provider(provider)

    return trace.get_tracer(service_name)
