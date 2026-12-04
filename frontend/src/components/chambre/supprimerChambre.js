const SupprimerChambre = ({ chambre, onSupprimer, onAnnuler }) => (
    <div className="boite boite-danger">
        <h2>Confirmer la suppression</h2>
        <p>Supprimer la chambre {chambre.numero_chambre} ?</p>
        <button className="btn-supprimer" onClick={onSupprimer}>Supprimer</button>
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default SupprimerChambre;