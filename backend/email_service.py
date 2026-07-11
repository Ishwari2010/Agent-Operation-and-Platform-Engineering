import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()


def send_notification(request):

    sender = os.getenv("EMAIL_USER")
    password = os.getenv("EMAIL_PASSWORD")
    receiver = os.getenv("NOTIFICATION_EMAIL")

    msg = EmailMessage()
    msg["Subject"] = "New Procurement Request Pending Approval"
    msg["From"] = sender
    msg["To"] = receiver

    msg.set_content(f"""
A new procurement request has been submitted.

Request Title : {request.requestTitle}
Vendor        : {request.vendorName}
Product       : {request.productName}
Estimated Cost: ₹{request.estimatedCost}
Requested By  : {request.requestedBy}

Status: Pending Approval
""")

    with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
        smtp.starttls()
        smtp.login(sender, password)
        smtp.send_message(msg)