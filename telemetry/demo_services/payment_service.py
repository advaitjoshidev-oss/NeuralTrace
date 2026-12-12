
from datetime import datetime, timezone
from time import perf_counter

from fastapi import FastAPI
from pydantic import BaseModel, Field

from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor

from telemetry.tracing import configure_tracing
from telemetry.metrics import configure_metrics


# Initialize FastAPI application
app = FastAPI(
    title="NeuralTrace Payment Service",
    description="Demo microservice for payment management",
    version="1.0.0"
)


# Configure OpenTelemetry tracing
tracer = configure_tracing("payment-service")

# Configure OpenTelemetry metrics
_meter_provider, operations_counter, operation_duration = (
    configure_metrics("payment-service")
)

# Automatically trace incoming HTTP requests
FastAPIInstrumentor.instrument_app(app)


# Payment request validation
class PaymentCreate(BaseModel):
    order_id: int = Field(gt=0)
    amount: float = Field(gt=0)
    currency: str = "INR"


# Demo payment storage
payments = [
    {
        "id": 1,
        "order_id": 1,
        "amount": 55000.0,
        "currency": "INR",
        "status": "succeeded",
    }
]


# Root endpoint
@app.get("/")
def root():
    return {
        "service": "payment-service",
        "message": "Payment Service is running"
    }


# Health endpoint
@app.get("/health")
def health():
    return {
        "service": "payment-service",
        "status": "healthy"
    }


# Get all payments
@app.get("/payments")
def get_payments():
    return payments


# Create payment with tracing and metrics
@app.post("/payments", status_code=201)
def create_payment(payload: PaymentCreate):

    started_at = perf_counter()
    operation_status = "error"

    try:
        with tracer.start_as_current_span("payments.create") as span:

            payment = {
                "id": len(payments) + 1,
                **payload.model_dump(),
                "status": "succeeded",
                "created_at": datetime.now(timezone.utc).isoformat()
            }

            payments.append(payment)

            # Add tracing attributes
            span.set_attribute("payment.id", payment["id"])
            span.set_attribute("payment.order_id", payload.order_id)
            span.set_attribute("payment.amount", payload.amount)
            span.set_attribute("payment.currency", payload.currency)

            operation_status = "success"

            return payment

    finally:
        # Calculate operation duration
        duration = perf_counter() - started_at

        # Metric attributes
        attributes = {
            "operation": "payments.create",
            "status": operation_status
        }

        # Count payment creation attempts
        operations_counter.add(1, attributes)

        # Record payment operation duration
        operation_duration.record(duration, attributes)
