const SupprimerClient = ({ client, onSupprimer, onAnnuler }) => (
    <div className="boite boite-danger">
        <h2>Confirmer la suppression</h2>
        <p>Supprimer le client {client.prenom_client} {client.nom_client} ?</p>
        <button className="btn-supprimer" onClick={onSupprimer}>Supprimer</button>
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default SupprimerClient;
