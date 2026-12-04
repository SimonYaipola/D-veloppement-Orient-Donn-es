import Chambre from "./chambreFonction";

const ListeChambre = ({ chambres = [], onAjouter, onModifier, onSupprimer }) => (
    <table className="tableau">
        <thead>
            <tr>
                <th>Numéro</th>
                <th>Type</th>
                <th>État</th>
                <th>Informations</th>
                <th>
                    <button className="btn-creer" onClick={onAjouter}>Ajouter</button>
                </th>
            </tr>
        </thead>
        <tbody>
            {chambres.length === 0 && (
                <tr>
                    <td colSpan="5">Aucune chambre.</td>
                </tr>
            )}
            {chambres.map((chambre) => (
                <Chambre
                    key={chambre.idChambre}
                    chambre={chambre}
                    onModifier={onModifier}
                    onSupprimer={onSupprimer}
                />
            ))}
        </tbody>
    </table>
);

export default ListeChambre;