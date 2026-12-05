
const RechercherClient = ({ recherche, onChange }) => (
    <input
        placeholder="Prénom, nom, adresse ou mobile"
        value={recherche}
        onChange={(e) => onChange(e.target.value)}
    />
);

export default RechercherClient;
