const SupprimerReservation = ({ reservation, onSupprimer, onAnnuler }) => (
    <div className="boite boite-danger">
        <h2>Supprimer la réservation {reservation.numero_reservation}</h2>
        <p>Êtes-vous sûr de vouloir supprimer la réservation {reservation.numero_reservation} ?</p>
        <button className="btn-supprimer" onClick={onSupprimer}>Supprimer</button>
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default SupprimerReservation;