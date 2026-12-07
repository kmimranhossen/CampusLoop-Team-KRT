
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_

from database import get_db
from models import Message, User, Product
from message_schemas import MessageCreate, MessageResponse
from dependencies import get_current_user

router = APIRouter(prefix="/messages", tags=["Messages"])


# 1. Send a message to seller or reply to buyer
@router.post(
    "/",
    response_model=MessageResponse,
    status_code=status.HTTP_201_CREATED
)
def send_message(
    message_data: MessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(
        Product.id == message_data.product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    receiver = db.query(User).filter(
        User.id == message_data.receiver_id
    ).first()

    if not receiver:
        raise HTTPException(
            status_code=404,
            detail="Receiver not found"
        )

    if current_user.id == receiver.id:
        raise HTTPException(
            status_code=400,
            detail="You cannot send a message to yourself"
        )

    # Buyer must contact the product seller.
    if current_user.id != product.seller_id:
        if receiver.id != product.seller_id:
            raise HTTPException(
                status_code=400,
                detail="You can only contact the product seller"
            )

    # Seller can reply only to a buyer who contacted them.
    else:
        previous_message = db.query(Message).filter(
            Message.product_id == product.id,
            Message.sender_id == receiver.id,
            Message.receiver_id == current_user.id
        ).first()

        if not previous_message:
            raise HTTPException(
                status_code=403,
                detail="You can only reply to a buyer who contacted you"
            )

    new_message = Message(
        sender_id=current_user.id,
        receiver_id=receiver.id,
        product_id=product.id,
        content=message_data.content
    )

    db.add(new_message)
    db.commit()
    db.refresh(new_message)

    return new_message


# 2. Get received messages (Inbox)
@router.get("/inbox", response_model=list[MessageResponse])
def get_inbox(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    messages = db.query(Message).filter(
        Message.receiver_id == current_user.id
    ).order_by(Message.id.desc()).all()

    return messages


# 3. Get sent messages
@router.get("/sent", response_model=list[MessageResponse])
def get_sent_messages(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    messages = db.query(Message).filter(
        Message.sender_id == current_user.id
    ).order_by(Message.id.desc()).all()

    return messages


# 4. Get conversation with another user about a product
@router.get(
    "/conversation/{other_user_id}/{product_id}",
    response_model=list[MessageResponse]
)
def get_conversation(
    other_user_id: int,
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    messages = db.query(Message).filter(
        Message.product_id == product_id,
        or_(
            (
                Message.sender_id == current_user.id
            ) & (
                Message.receiver_id == other_user_id
            ),
            (
                Message.sender_id == other_user_id
            ) & (
                Message.receiver_id == current_user.id
            )
        )
    ).order_by(Message.id.asc()).all()

    # Mark received messages as read.
    for message in messages:
        if message.receiver_id == current_user.id:
            message.is_read = True

    db.commit()

    return messages
