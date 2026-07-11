from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine, SessionLocal
from models import ProcurementRequest
from schemas import ProcurementCreate
from email_service import send_notification

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {"message": "FastAPI Backend Running"}


# ==========================
# GET ALL PROCUREMENT REQUESTS
# ==========================
@app.get("/procurement")
def get_all_procurements():

    db = SessionLocal()

    try:
        requests = db.query(ProcurementRequest).all()

        data = []

        for req in requests:
            data.append({
                "id": req.id,
                "requestTitle": req.request_title,
                "vendorName": req.vendor_name,
                "productName": req.product_name,
                "estimatedCost": req.estimated_cost,
                "requestedBy": req.requested_by
            })

        return {
            "success": True,
            "count": len(data),
            "data": data
        }

    finally:
        db.close()


# ==========================
# GET PROCUREMENT BY ID
# ==========================
@app.get("/procurement/{request_id}")
def get_procurement(request_id: int):

    db = SessionLocal()

    try:
        req = (
            db.query(ProcurementRequest)
            .filter(ProcurementRequest.id == request_id)
            .first()
        )

        if req is None:
            raise HTTPException(
                status_code=404,
                detail="Procurement Request Not Found"
            )

        return {
            "success": True,
            "data": {
                "id": req.id,
                "requestTitle": req.request_title,
                "vendorName": req.vendor_name,
                "productName": req.product_name,
                "estimatedCost": req.estimated_cost,
                "requestedBy": req.requested_by
            }
        }

    finally:
        db.close()


# ==========================
# CREATE PROCUREMENT REQUEST
# ==========================
@app.post("/procurement")
def create_procurement(request: ProcurementCreate):

    db = SessionLocal()

    try:
        new_request = ProcurementRequest(
            request_title=request.requestTitle,
            vendor_name=request.vendorName,
            product_name=request.productName,
            estimated_cost=request.estimatedCost,
            requested_by=request.requestedBy,
        )

        db.add(new_request)
        db.commit()
        db.refresh(new_request)

        try:
            send_notification(request)
        except Exception as e:
            print("Email sending failed:", e)

        return {
            "success": True,
            "message": "Procurement Request Submitted Successfully",
            "requestId": new_request.id
        }

    finally:
        db.close()