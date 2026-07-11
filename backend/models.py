from sqlalchemy import Column, Integer, String, Float
from database import Base

class ProcurementRequest(Base):
    __tablename__ = "procurement_requests"

    id = Column(Integer, primary_key=True, index=True)
    request_title = Column(String)
    vendor_name = Column(String)
    product_name = Column(String)
    estimated_cost = Column(Float)
    requested_by = Column(String)