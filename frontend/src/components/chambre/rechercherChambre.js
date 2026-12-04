
const RechercherChambre = ({ recherche, onChange }) => (
    <input
        placeholder="N° de chambre, type ou état"
        value={recherche}
        onChange={(e) => onChange(e.target.value)}
    />
);

export default RechercherChambre;