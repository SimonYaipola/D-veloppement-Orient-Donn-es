import FormulaireReservation from "./formulaireReservation";
const CreerReservation = ({ clients, chambres, erreur, onCreer, onAnnuler }) => (
    <div className="boite">
        <h2>Ajouter une réservation</h2>
        <FormulaireReservation clients={clients} chambres={chambres} texteBouton="Ajouter" onEnregistrer={onCreer} />
        {erreur && <p role="alert">{erreur}</p>}
        <button onClick={onAnnuler}>Annuler</button>
    </div>

);

export default CreerReservation;