import FormulaireReservation from "./formulaireReservation";
const CreerReservation = ({ clients, chambres, onCreer, onAnnuler }) => (
    <div className="boite">
        <h2>Ajouter une réservation</h2>
        <FormulaireReservation clients={clients} chambres={chambres} texteBouton="Ajouter" onEnregistrer={onCreer} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>

);

export default CreerReservation;