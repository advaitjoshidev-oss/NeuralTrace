
from opentelemetry import metrics

from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.metrics import MeterProvider

from opentelemetry.sdk.metrics.export import (
    PeriodicExportingMetricReader
)

from opentelemetry.exporter.otlp.proto.http.metric_exporter import (
    OTLPMetricExporter
)

def configure_metrics(service_name: str):
    """
    Configure application metrics and export them
    to the NeuralTrace OpenTelemetry Collector.
    """

    resource = Resource.create({
        "service.name": service_name,
        "service.version": "1.0.0",
        "deployment.environment": "development",
    })

    exporter = OTLPMetricExporter(
        endpoint="http://127.0.0.1:4318/v1/metrics"
    )

    reader = PeriodicExportingMetricReader(
        exporter,
        export_interval_millis=5000
    )

    provider = MeterProvider(
        resource=resource,
        metric_readers=[reader]
    )

    metrics.set_meter_provider(provider)

    meter = metrics.get_meter(service_name)

    operations_counter = meter.create_counter(
        name="neuraltrace.operations",
        unit="1",
        description="Number of completed business operations"
    )

    operation_duration = meter.create_histogram(
        name="neuraltrace.operation.duration",
        unit="s",
        description="Duration of business operations in seconds"
    )

    return provider, operations_counter, operation_duration