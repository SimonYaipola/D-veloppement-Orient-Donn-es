const RechercherTypeChambre = ({ recherche, onChange }) => (
    <input
        placeholder="Nom ou description"
        value={recherche}
        onChange={(e) => onChange(e.target.value)}
    />
);

export default RechercherTypeChambre;