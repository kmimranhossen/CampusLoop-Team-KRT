

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import Product, User
from product_schemas import (
    ProductCreate,
    ProductResponse,
    ProductDetailsResponse
)
from dependencies import get_current_user

router = APIRouter(prefix="/products", tags=["Products"])


# 1. Create a new product
@router.post(
    "/",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED
)
def create_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_product = Product(
        title=product_data.title,
        description=product_data.description,
        price=product_data.price,
        category=product_data.category,
        condition=product_data.condition,
        image_url=product_data.image_url,
        seller_id=current_user.id
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


# 2. Get all available products
@router.get("/", response_model=list[ProductResponse])
def get_products(db: Session = Depends(get_db)):
    products = db.query(Product).filter(
        Product.is_available == True
    ).order_by(Product.id.desc()).all()

    return products


# 3. Get products of the logged-in user
@router.get("/my", response_model=list[ProductResponse])
def get_my_products(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    products = db.query(Product).filter(
        Product.seller_id == current_user.id
    ).order_by(Product.id.desc()).all()

    return products


# 4. Update own product
@router.put("/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_data: ProductCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.seller_id == current_user.id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found or you are not the owner"
        )

    product.title = product_data.title
    product.description = product_data.description
    product.price = product_data.price
    product.category = product_data.category
    product.condition = product_data.condition
    product.image_url = product_data.image_url

    db.commit()
    db.refresh(product)

    return product


# 5. Delete own product
@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.seller_id == current_user.id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found or you are not the owner"
        )

    db.delete(product)
    db.commit()

    return {
        "message": "Product deleted successfully"
    }


# 6. Get a single product with seller information
@router.get(
    "/{product_id}",
    response_model=ProductDetailsResponse
)
def get_product(
    product_id: int,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.is_available == True
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product
