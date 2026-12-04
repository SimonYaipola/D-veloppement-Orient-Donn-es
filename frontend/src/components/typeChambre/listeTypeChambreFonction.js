import TypeChambre from "./typeChambreFonction";

const ListeTypeChambre = ({ typesChambre = [], onAjouter, onModifier, onSupprimer }) => (
    <table className="tableau">
        <thead>
            <tr>
                <th>Nom</th>
                <th>Prix</th>
                <th>Description</th>
                <th>
                    <button className="btn-creer" onClick={onAjouter}>Ajouter</button>
                </th>
            </tr>
        </thead>
        <tbody>
            {typesChambre.length === 0 && (
                <tr>
                    <td colSpan="4">Aucun type de chambre.</td>
                </tr>
            )}
            {typesChambre.map((typeChambre) => (
                <TypeChambre
                    key={typeChambre.id_type_chambre}
                    typeChambre={typeChambre}
                    onModifier={onModifier}
                    onSupprimer={onSupprimer}
                />
            ))}
        </tbody>
    </table>
);

export default ListeTypeChambre;