import uuid

from sqlalchemy import select, update
from sqlalchemy.orm import Session
from DTO.clientDTO import ClientDTO
from engine.connexion import engine
from modele.client import Client

with Session(engine) as session:


    def creerClient(client: ClientDTO):
        with Session(engine) as session:
            # Le numéro de mobile doit être unique : il sert à identifier le client.
            stmt = select(Client).where(
                Client.mobile == client.mobile_client
            )
            if session.execute(stmt).scalars().first() is not None:
                raise ValueError("Un client avec ce numéro de mobile existe déjà.")

            if client.id_client is None:
                client.id_client = uuid.uuid4()

            nouveauClient = Client(
                nom=client.nom_client,
                prenom=client.prenom_client,
                adresse=client.adresse_client,
                mot_de_passe=client.mot_de_passe_client,
                mobile=client.mobile_client,
                id_client=str(client.id_client).upper(),
            )

            session.add(nouveauClient)
            session.commit()

            return client

    def rechercherClient(id_client: uuid.UUID):
        if id_client is None:
            raise ValueError("L'identifiant du client est obligatoire.")

        if not isinstance(id_client, (uuid.UUID, str)):
            raise TypeError("L'identifiant du client doit être un UUID.")

        try:
            id_client = uuid.UUID(str(id_client))
        except ValueError:
            raise ValueError("L'identifiant du client n'est pas un UUID valide.")

        with Session(engine) as session:
            client = session.get(Client, str(id_client).upper())

            if client is None:
                raise ValueError("Le client est introuvable.")

            return ClientDTO(client)

    def authentifierClient(mobile: str, mot_de_passe: str):
        if not mobile or not mot_de_passe:
            raise ValueError("Le mobile et le mot de passe sont obligatoires.")

        with Session(engine) as session:
            # Le numéro de mobile sert à identifier le client
            stmt = select(Client).where(
                Client.mobile == mobile
            )
            client = session.execute(stmt).scalars().first()

            if client is None or client.mot_de_passe != mot_de_passe:
                raise ValueError("Usager ou mot de passe incorrect.")

            return ClientDTO(client)

    def getTousLesClients():
        with Session(engine) as session:
            stmt = select(Client).order_by(Client.nom, Client.prenom)
            result = session.execute(stmt)

            return [ClientDTO(client) for client in result.scalars()]

    def modifierClient(client: ClientDTO):
        if client.id_client is None:
            raise ValueError("L'identifiant du client est obligatoire.")

        with Session(engine) as session:
            clientAModifier = session.get(Client, str(client.id_client).upper())

            if clientAModifier is None:
                raise ValueError("Le client est introuvable.")

            stmt = select(Client).where(
                Client.mobile == client.mobile_client,
                Client.id_client != clientAModifier.id_client,
            )
            if session.execute(stmt).scalars().first() is not None:
                raise ValueError("Un autre client utilise déjà ce numéro de mobile.")

            session.execute(
                update(Client).where(Client.id_client == clientAModifier.id_client).values(
                    nom=client.nom_client,
                    prenom=client.prenom_client,
                    adresse=client.adresse_client,
                    mot_de_passe=client.mot_de_passe_client,
                    mobile=client.mobile_client,
                )
            )
            session.commit()
            return client

    def supprimerClient(id_client: uuid.UUID):
        if id_client is None:
            raise ValueError("L'identifiant du client est obligatoire.")

        with Session(engine) as session:
            client = session.get(Client, str(id_client).upper())

            if client is None:
                raise ValueError("Le client est introuvable.")

            if client.reservations:
                raise ValueError("Ce client a des réservations et ne peut pas être supprimé.")
            session.delete(client)
            session.commit()
