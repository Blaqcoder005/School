from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import engine, Base, SessionLocal
import models
from auth import hash_password, verify_password, create_token, verify_token
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/register-admin")
def register_admin(email: str, password: str, db: Session = Depends(get_db)):
    hashed = hash_password(password)
    admin = models.Admin(email=email, password=hashed)
    db.add(admin)
    db.commit()
    return {"message": "Admin created"}

@app.post("/login")
def login(email: str, password: str, db: Session = Depends(get_db)):
    admin = db.query(models.Admin).filter(models.Admin.email == email).first()

    if not admin or not verify_password(password, admin.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"sub": admin.email})
    return {"access_token": token}

@app.post("/apply")
def apply(student_name: str, parent_name: str, class_level: str, db: Session = Depends(get_db)):
    application = models.Application(
        student_name=student_name,
        parent_name=parent_name,
        class_level=class_level
    )
    db.add(application)
    db.commit()
    return {"message": "Application submitted"}

@app.get("/applications")
def get_applications(
    email: str = Depends(verify_token),
    db: Session = Depends(get_db)
):
    return db.query(models.Application).all()

@app.post("/something-secure")
def secure_route(user: str = Depends(verify_token)):
    return {"message": "Authorized"}
