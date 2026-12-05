function Reservation({reservation, onModifier, onSupprimer}){
    return(
        <tr>
            <td>{reservation.numero_reservation}</td>
            <td>{reservation.client.prenom_client}</td>
            <td>{reservation.date_debut_reservation} au {reservation.date_fin_reservation}</td>
            <td>{reservation.chambre.numero_chambre}</td>
            <td>{reservation.prix_jour} $</td>
             <td>
                <button className="btn-modifier" onClick={() => onModifier(reservation)}>Modifier</button>
                <button className="btn-supprimer" onClick={() => onSupprimer(reservation)}>Supprimer</button>
            </td>
        </tr>
    );
}

export default Reservation;