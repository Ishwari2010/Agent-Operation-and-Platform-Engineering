import React from "react";
import "./ProcurementForm.css";

function ProcurementForm() {
  return (
    <div className="container">
      <div className="form-card">
        <h1 className="form-title">Procurement Request Form</h1>
        <p className="form-subtitle">
            Submit a new procurement request.
        </p>

        <form>

          <label>Request Title</label>
          <input
            type="text"
            placeholder="e.g. Purchase of Office Laptops"
          />

          <label>Vendor Name</label>
          <input
            type="text"
            placeholder="e.g. Dell Technologies"
          />

          <label>Product Name</label>
          <input
            type="text"
            placeholder="e.g. Dell Latitude 5450"
          />

          <label>Estimated Cost (₹)</label>
          <input
            type="number"
            placeholder="e.g. 120000"
          />

          <label>Requested By</label>
          <input
            type="text"
            placeholder="Enter your name"
          />

          <div className="button-group">
            <button type="submit">Submit Request</button>
            <button type="reset" className="reset-btn">
              Reset
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default ProcurementForm;