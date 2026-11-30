from fastapi import FastAPI


app = FastAPI(
    title="Agentic AI Student Support System",
    description=(
        "Multi-Agent System for Student Learning "
        "and Enquiry Management"
    ),
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Agentic AI Student Support System",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }