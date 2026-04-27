from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.schemas.ticket_schema import TicketCreate
from app.database.connection import tickets_collection

router = APIRouter()

def ticket_serializer(ticket):
    return {
        "id": str(ticket["_id"]),
        "title": ticket["title"],
        "description": ticket["description"],
        "priority": ticket["priority"],
        "status": ticket["status"]
    }

@router.post("/tickets")
def create_ticket(ticket: TicketCreate):
    new_ticket = {
        "title": ticket.title,
        "description": ticket.description,
        "priority": ticket.priority,
        "status": "Open"
    }

    result = tickets_collection.insert_one(new_ticket)
    created_ticket = tickets_collection.find_one({"_id": result.inserted_id})
    return ticket_serializer(created_ticket)

@router.get("/tickets")
def get_tickets():
    tickets = tickets_collection.find()
    return [ticket_serializer(ticket) for ticket in tickets]

@router.patch("/tickets/{id}/resolve")
def resolve_ticket(id: str):
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid ticket ID")

    ticket = tickets_collection.find_one({"_id": ObjectId(id)})

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    tickets_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": {"status": "Resolved"}}
    )

    updated_ticket = tickets_collection.find_one({"_id": ObjectId(id)})
    return ticket_serializer(updated_ticket)