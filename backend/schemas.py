from pydantic import BaseModel

class ProcurementCreate(BaseModel):
    requestTitle: str
    vendorName: str
    productName: str
    estimatedCost: float
    requestedBy: str

class ProcurementResponse(BaseModel):
    id: int
    requestTitle: str
    vendorName: str
    productName: str
    estimatedCost: float
    requestedBy: str

    class Config:
        from_attributes = True