const RechercherReservation = ({ recherche, onChange }) => (
    <input
        placeholder="N° de réservation, nom ou prénom"
        value={recherche}
        onChange={(e) => onChange(e.target.value)}
    />
);  

export default RechercherReservation;