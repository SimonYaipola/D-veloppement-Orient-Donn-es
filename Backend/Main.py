from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
import uvicorn
import fastapi
from pydantic import BaseModel
from fastapi import FastAPI, HTTPException
from metier.chambreMetier import creerChambre, getChambreParNumero, ChambreDTO
from metier.typeChambreMetier import creerTypeChambre, TypeChambreDTO
from DTO.chambreDTO import TypeChambreDTO
from metier.reservationMetier import rechercherReservation
from metier.clientMetier import creerClient, modifierClient, rechercherClient, supprimerClient, getTousLesClients, authentifierClient
from DTO.clientDTO import ClientDTO

from fastapi.middleware.cors import CORSMiddleware
from uuid import UUID
import uuid
import uvicorn
from fastapi import status
from fastapi import Form, status
from pydantic import ValidationError
from datetime import date
from typing import Optional
from uuid import UUID

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import String
from sqlalchemy.exc import NoResultFound

import DTO.reservationDTO
from DTO.chambreDTO import ChambreDTO
from DTO.typechambreDTO import TypeChambreDTO
from metier.chambreMetier import (
    creerChambre,
    getChambreParNumero,
    modifierChambre,
    supprimerChambre,
    getToutesLesChambres,
)
from metier.reservationMetier import (
    ReservationDTO,
    creerReservation,
    modifierReservation,
    rechercherReservation,
    supprimerReservation,
    getToutesLesReservations,
    reserverChambre,
)
from metier.typeChambreMetier import (
    creerTypeChambre,
    modifierTypeChambre,
    rechercherTypeChambre,
    supprimerTypeChambre,
    getTousLesTypesChambre,
)


fake_users_db = {
    "johndoe":{
        "username": "johndoe",
        "full_name": "John Doe",
        "email": "johndoe@example.com",
        "hashed_password": "fakehashedsecret",
        "role": "admin"
    },
}

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@app.post("/token")
async def login(form_data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    user_dict = fake_users_db.get(form_data.username)
    if user_dict:
        user = UserInDB(**user_dict)
        hashed_password = fake_hash_password(form_data.password)
        if not hashed_password == user.hashed_password:
            raise HTTPException(status_code=400, detail="Usager ou mot de passe incorrect.")

        return{"access_token": user.username, "token_type": "bearer", "role": user.role, "nom": user.full_name}

    # Un client se connecte avec son numéro de mobile
    try:
        client = authentifierClient(form_data.username, form_data.password)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

    return{"access_token": "client:" + str(client.id_client), "token_type": "bearer", "role": "client", "nom": client.prenom_client}

def fake_hash_password(password: str):
    return "fakehashed" + password

def fake_decode_token(token):
    if token.startswith("client:"):
        return get_client(token.removeprefix("client:"))
    user = get_user(fake_users_db, token)
    return user

def get_user(db, username: str):
    if username in db:
        user_dict = db[username]
        return UserInDB(**user_dict)

def get_client(id_client: str):
    try:
        client = rechercherClient(id_client)
    except ValueError:
        return None
    return User(
        username=client.mobile_client,
        full_name=client.prenom_client + " " + client.nom_client,
        role="client",
        id_client=client.id_client,
    )

class User (BaseModel):
    username: str
    email: str | None = None
    full_name: str |None = None
    role: str | None = None
    id_client: UUID | None = None

class UserInDB(User):
    hashed_password: str

async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    user = fake_decode_token(token)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

async def get_current_admin(current_user: Annotated[User, Depends(get_current_user)]):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé à l'administrateur.",
        )
    return current_user

async def get_current_client(current_user: Annotated[User, Depends(get_current_user)]):
    if current_user.role != "client":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé aux clients.",
        )
    return current_user

# ---------- Chambre ----------

@app.get("/chambres")
def rechercher_chambres(current_user: Annotated[User, Depends(get_current_admin)]):
    return getToutesLesChambres()

@app.get("/chambre/{no_chambre}")
def rechercher_chambre(current_user: Annotated[User, Depends(get_current_admin)], no_chambre: int):
    try:
        chambre = getChambreParNumero(no_chambre)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    if chambre is None:
        raise HTTPException(status_code=404, detail="Chambre introuvable.")
    return chambre

@app.post("/creerChambre", status_code=201)
def creer_chambre(current_user: Annotated[User, Depends(get_current_admin)],
                  numero_chambre: int, disponible_reservation: bool,
                  id_type_chambre: UUID,
                  autre_informations: Optional[str] = None
                  ):
    try:
        type_chambre = rechercherTypeChambre(id_type_chambre)
        chambre = ChambreDTO(
            numero_chambre=numero_chambre,
            disponible_reservation=disponible_reservation,
            autre_informations=autre_informations,
            type_chambre=type_chambre
        )
        return creerChambre(chambre)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.put("/modifierChambre")
def modifier_chambre(current_user: Annotated[User, Depends(get_current_admin)],
                     id_chambre: UUID, numero_chambre: int, disponible_reservation: bool,
                     id_type_chambre: UUID,
                     autre_informations: Optional[str] = None):
    try:
        type_chambre = rechercherTypeChambre(id_type_chambre)
        chambre = ChambreDTO(
            idChambre=id_chambre,
            numero_chambre=numero_chambre,
            disponible_reservation=disponible_reservation,
            autre_informations=autre_informations,
            type_chambre=type_chambre
        )
        return modifierChambre(chambre)
    except NoResultFound as e:
        raise HTTPException(status_code=404, detail="Chambre introuvable.") from e
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.delete("/supprimerChambre/{id_chambre}")
def supprimer_chambre(current_user: Annotated[User, Depends(get_current_admin)], id_chambre: UUID):
    try:
        supprimerChambre(id_chambre)
        return {"message": "Chambre supprimée."}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

# ---------- Type de chambre ----------

@app.post("/creerTypeChambre", status_code=201)
def creer_type_chambre(current_user: Annotated[User, Depends(get_current_admin)],
                       nom_type: str, prix_plancher: float,
                       prix_plafond: Optional[float] = None,
                       description_chambre: Optional[str] = None):
    try:
        type_chambre = TypeChambreDTO(
            nom_type=nom_type,
            prix_plancher=prix_plancher,
            prix_plafond=prix_plafond,
            description_chambre=description_chambre
        )
        return creerTypeChambre(type_chambre)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.get("/typesChambre")
def rechercher_types_chambre(current_user: Annotated[User, Depends(get_current_admin)]):
    return getTousLesTypesChambre()

@app.get("/rechercherTypeChambre/{id_type_chambre}")
def rechercher_type_chambre(current_user: Annotated[User, Depends(get_current_admin)], id_type_chambre: UUID):
    try:
        return rechercherTypeChambre(id_type_chambre)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.put("/modifierTypeChambre")
def modifier_type_chambre(current_user: Annotated[User, Depends(get_current_admin)],
                          id_type_chambre: UUID, nom_type: str, prix_plancher: float,
                          prix_plafond: Optional[float] = None,
                          description_chambre: Optional[str] = None):
    try:
        type_chambre = TypeChambreDTO(
            id_type_chambre=id_type_chambre,
            nom_type=nom_type,
            prix_plancher=prix_plancher,
            prix_plafond=prix_plafond,
            description_chambre=description_chambre
        )
        return modifierTypeChambre(type_chambre)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.delete("/supprimerTypeChambre/{id_type_chambre}")
def supprimer_type_chambre(current_user: Annotated[User, Depends(get_current_admin)], id_type_chambre: UUID):
    try:
        supprimerTypeChambre(id_type_chambre)
        return {"message": "Type de chambre supprimé."}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

# ---------- Réservation  ----------

@app.post("/creerReservation")
def read_item(current_user: Annotated[User, Depends(get_current_admin)], date_debut: date, date_fin: date, prix_jour: float, info_reservation: str, id_client: str, id_chambre: str, numero_reservation: int):
    try:
        reservation = DTO.reservationDTO.ReservationCreerDTO(
                    date_debut_reservation=date_debut,
                    date_fin_reservation=date_fin,
                    prix_jour=prix_jour,
                    info_reservation=info_reservation,
                    id_client=UUID(id_client),
                    id_chambre=UUID(id_chambre),
                    numero_reservation=numero_reservation
                )
        return creerReservation(reservation)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.get("/rechercherReservation")
def read_item(current_user: Annotated[User, Depends(get_current_admin)], no_reservation: int, no_chambre: int | None = None):
    try:
        return rechercherReservation(no_reservation, no_chambre)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.post("/modifierReservation")
def read_item(current_user: Annotated[User, Depends(get_current_admin)], numero_reservation: int, date_debut: date | None = None, date_fin: date | None = None, prix_jour: float | None = None, info_reservation: str | None = None, id_chambre: str | None = None):
    DTOAModifier = rechercherReservation(numero_reservation)
    
    if (date_debut != None):
        DTOAModifier.date_debut_reservation = date_debut

    if (date_fin != None):
        DTOAModifier.date_fin_reservation = date_fin

    if (prix_jour != None):
        DTOAModifier.prix_jour = prix_jour

    if (info_reservation != None):
        DTOAModifier.info_reservation = info_reservation

    if (id_chambre != None):
        DTOAModifier.id_chambre = id_chambre
    try:
    
        return modifierReservation(DTOAModifier, str(id_chambre) if id_chambre else None)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.delete("/supprimerReservation")
def read_item(current_user: Annotated[User, Depends(get_current_admin)], no_reservation: int):
    try:
        return supprimerReservation(no_reservation)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.get("/reservations")
def rechercher_reservations(current_user: Annotated[User, Depends(get_current_admin)]):
    return getToutesLesReservations()

# ---------- Client ----------

@app.get("/clients")
def rechercher_clients(current_user: Annotated[User, Depends(get_current_admin)]):
    return getTousLesClients()

@app.post("/creerClient", status_code=201)
def creer_client(
    current_user: Annotated[User, Depends(get_current_admin)],
    nom_client: Annotated[str, Form()],
    prenom_client: Annotated[str, Form()],
    adresse_client: Annotated[str, Form()],
    mot_de_passe_client: Annotated[str, Form()],
    mobile_client: Annotated[str, Form()],
    ):
    try:
        client = ClientDTO(
            nom_client=nom_client,
            prenom_client=prenom_client,
            adresse_client=adresse_client,
            mot_de_passe_client=mot_de_passe_client,
            mobile_client=mobile_client,
            )
        return creerClient(client)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.put("/modifierClient/{id_client}")
def modifier_client(
    current_user: Annotated[User, Depends(get_current_admin)],
    id_client: UUID,
    nom_client: Annotated[str, Form()],
    prenom_client: Annotated[str, Form()],
    adresse_client: Annotated[str, Form()],
    mot_de_passe_client: Annotated[str, Form()],
    mobile_client: Annotated[str, Form()],
    ):
    try:
        client = ClientDTO(
        id_client=id_client,
        nom_client=nom_client,
        prenom_client=prenom_client,
        adresse_client=adresse_client,
        mot_de_passe_client=mot_de_passe_client,
        mobile_client=mobile_client,
    )
        return modifierClient(client)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.get("/rechercherClient/{id_client}")
def rechercher_client(
    id_client: UUID,
    current_user: Annotated[User, Depends(get_current_admin)]
    ):
    try:
        return rechercherClient(id_client)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

@app.delete("/supprimerClient/{id_client}")
def supprimer_client(
    id_client: UUID,
    current_user: Annotated[User, Depends(get_current_admin)]):
    try:
        supprimerClient(id_client)
        return {"message": "Client supprimé."}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e


# ---------- Interface client ----------

# Accessible sans être connecté
@app.post("/creerCompteClient", status_code=201)
def creer_compte_client(
    nom_client: Annotated[str, Form()],
    prenom_client: Annotated[str, Form()],
    adresse_client: Annotated[str, Form()],
    mot_de_passe_client: Annotated[str, Form()],
    mobile_client: Annotated[str, Form()],
    ):
    try:
        client = ClientDTO(
            nom_client=nom_client,
            prenom_client=prenom_client,
            adresse_client=adresse_client,
            mot_de_passe_client=mot_de_passe_client,
            mobile_client=mobile_client,
            )
        return creerClient(client).model_dump(exclude={"mot_de_passe_client"})
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

# Accessible sans être connecté
@app.get("/chambresPubliques")
def rechercher_chambres_publiques():
    return getToutesLesChambres()

@app.post("/reserverChambre", status_code=201)
def reserver_chambre(current_user: Annotated[User, Depends(get_current_client)], id_chambre: UUID, date_debut: date, date_fin: date):
    try:
        reservation = reserverChambre(current_user.id_client, id_chambre, date_debut, date_fin)
        return reservation.model_dump(exclude={"client": {"mot_de_passe_client"}})
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

@app.get("/monCompte")
def mon_compte(current_user: Annotated[User, Depends(get_current_client)]):
    try:
        return rechercherClient(current_user.id_client).model_dump(exclude={"mot_de_passe_client"})
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e


uvicorn.run (app, host="127.0.0.1", port=8000)