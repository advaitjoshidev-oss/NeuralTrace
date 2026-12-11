
from datetime import datetime, timezone

from fastapi import FastAPI
from pydantic import BaseModel, Field

from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
from telemetry.tracing import configure_tracing


# Initialize FastAPI application
app = FastAPI(
    title="NeuralTrace Order Service",
    description="Demo microservice for order management",
    version="1.0.0"
)


# Configure OpenTelemetry
tracer = configure_tracing("order-service")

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


# Create order with custom OpenTelemetry span
@app.post("/orders", status_code=201)
def create_order(payload: OrderCreate):

    with tracer.start_as_current_span("orders.create") as span:

        order = {
            "id": len(orders) + 1,
            **payload.model_dump(),
            "status": "created",
            "created_at": datetime.now(timezone.utc).isoformat()
        }

        orders.append(order)

        # Add useful tracing attributes
        span.set_attribute("order.id", order["id"])
        span.set_attribute("order.product", payload.product_name)
        span.set_attribute("order.amount", payload.amount)

        return order
