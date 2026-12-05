import Reservation from "./reservationFonction";

const ListeReservation = ({ reservations = [], onAjouter, onModifier, onSupprimer}) => (
    <table className="tableau">
        <thead>
            <tr>
                <th>Numéro de réservation</th>
                <th>Client</th>
                <th>Période</th>
                <th>Chambre</th>
                <th>Prix/Jour</th>
                <th> 
                    <button className="btn-creer" onClick={onAjouter}>Crée une réservation</button>
                </th>
            </tr>
        </thead>
        <tbody>
            {reservations.length === 0 &&(
               <tr>
                    <td colSpan="6">Aucune réservation.</td>
               </tr>
            )}
            {reservations.map((reservation) => (
                <Reservation
                    key={reservation.id_reservation}
                    reservation={reservation}
                    onModifier={onModifier}
                    onSupprimer={onSupprimer}
                />
            ))}
        </tbody>
    </table>
);

export default ListeReservation;