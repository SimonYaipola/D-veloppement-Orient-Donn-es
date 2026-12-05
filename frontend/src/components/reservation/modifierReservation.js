import FormulaireReservation from "./formulaireReservation";

const ModifierReservation = ({ reservation, onModifier, onAnnuler }) => (
    <div className="boite">
        <h2>Modifier la réservation {reservation.numero_reservation}</h2>
        <FormulaireReservation initial={reservation} texteBouton="Enregistrer" onEnregistrer={onModifier} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default ModifierReservation;
