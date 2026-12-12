
from datetime import datetime, timezone
from time import perf_counter

from fastapi import FastAPI
from pydantic import BaseModel, Field

from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor

from telemetry.tracing import configure_tracing
from telemetry.metrics import configure_metrics


# Initialize FastAPI application
app = FastAPI(
    title="NeuralTrace Order Service",
    description="Demo microservice for order management",
    version="1.0.0"
)


# Configure OpenTelemetry tracing
tracer = configure_tracing("order-service")

# Configure OpenTelemetry metrics
_meter_provider, operations_counter, operation_duration = (
    configure_metrics("order-service")
)

# Automatically trace incoming HTTP requests
FastAPIInstrumentor.instrument_app(app)


# Order request validation
class OrderCreate(BaseModel):
    customer_name: str = Field(min_length=2)
    product_name: str = Field(min_length=2)
    amount: float = Field(gt=0)


# Demo order storage
orders = [
    {
        "id": 1,
        "customer_name": "Demo Customer",
        "product_name": "Laptop",
        "amount": 55000.0,
        "status": "created",
    }
]


# Root endpoint
@app.get("/")
def root():
    return {
        "service": "order-service",
        "message": "Order Service is running"
    }


# Health endpoint
@app.get("/health")
def health():
    return {
        "service": "order-service",
        "status": "healthy"
    }


# Get all orders
@app.get("/orders")
def get_orders():
    return orders


# Create order with tracing and metrics
@app.post("/orders", status_code=201)
def create_order(payload: OrderCreate):

    started_at = perf_counter()
    operation_status = "error"

    try:
        with tracer.start_as_current_span("orders.create") as span:

            order = {
                "id": len(orders) + 1,
                **payload.model_dump(),
                "status": "created",
                "created_at": datetime.now(timezone.utc).isoformat()
            }

            orders.append(order)

            # Add tracing attributes
            span.set_attribute("order.id", order["id"])
            span.set_attribute("order.product", payload.product_name)
            span.set_attribute("order.amount", payload.amount)

            operation_status = "success"

            return order

    finally:
        # Calculate operation duration
        duration = perf_counter() - started_at

        # Metric attributes
        attributes = {
            "operation": "orders.create",
            "status": operation_status
        }

        # Count completed or failed operations
        operations_counter.add(1, attributes)

        # Record operation execution time
        operation_duration.record(duration, attributes)
