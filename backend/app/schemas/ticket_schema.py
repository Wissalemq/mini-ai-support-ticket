from pydantic import BaseModel
from typing import Literal

class TicketCreate(BaseModel):
    title: str
    description: str
    priority: Literal["low", "medium", "high"]

class TicketResponse(BaseModel):
    id: str
    title: str
    description: str
    priority: str
    status: str