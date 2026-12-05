const SupprimerTypeChambre = ({ typeChambre, onSupprimer, onAnnuler }) => (
    <div className="boite boite-danger">
        <h2>Confirmer la suppression</h2>
        <p>Supprimer le type {typeChambre.nom_type} ?</p>
        <button className="btn-supprimer" onClick={onSupprimer}>Supprimer</button>
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default SupprimerTypeChambre;