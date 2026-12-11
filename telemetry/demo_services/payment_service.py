
from datetime import datetime, timezone

from fastapi import FastAPI
from pydantic import BaseModel, Field

from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
from telemetry.tracing import configure_tracing


app = FastAPI(
    title="NeuralTrace Payment Service",
    description="Demo microservice for payment management",
    version="1.0.0"
)

# Configure OpenTelemetry
tracer = configure_tracing("payment-service")

# Automatically trace incoming HTTP requests
FastAPIInstrumentor.instrument_app(app)


class PaymentCreate(BaseModel):
    order_id: int = Field(gt=0)
    amount: float = Field(gt=0)
    currency: str = "INR"


payments = [
    {
        "id": 1,
        "order_id": 1,
        "amount": 55000.0,
        "currency": "INR",
        "status": "succeeded",
    }
]


@app.get("/")
def root():
    return {
        "service": "payment-service",
        "message": "Payment Service is running"
    }


@app.get("/health")
def health():
    return {
        "service": "payment-service",
        "status": "healthy"
    }


@app.get("/payments")
def get_payments():
    return payments


@app.post("/payments", status_code=201)
def create_payment(payload: PaymentCreate):

    with tracer.start_as_current_span("payments.create") as span:

        payment = {
            "id": len(payments) + 1,
            **payload.model_dump(),
            "status": "succeeded",
            "created_at": datetime.now(timezone.utc).isoformat()
        }

        payments.append(payment)

        span.set_attribute("payment.id", payment["id"])
        span.set_attribute("payment.order_id", payload.order_id)
        span.set_attribute("payment.amount", payload.amount)
        span.set_attribute("payment.currency", payload.currency)

        return payment
