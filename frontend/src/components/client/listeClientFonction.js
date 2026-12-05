import Client from "./clientFonctions";

const ListeClient = ({ clients = [], onAjouter, onModifier, onSupprimer }) => (
    <table className="tableau">
        <thead>
            <tr>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Adresse</th>
                <th>Mobile</th>
                <th>
                    <button className="btn-creer" onClick={onAjouter}>Ajouter</button>
                </th>
            </tr>
        </thead>
        <tbody>
            {clients.length === 0 && (
                <tr>
                    <td colSpan="5">Aucun client.</td>
                </tr>
            )}
            {clients.map((client) => (
                <Client
                    key={client.id_client}
                    client={client}
                    onModifier={onModifier}
                    onSupprimer={onSupprimer}
                />
            ))}
        </tbody>
    </table>
);

export default ListeClient;
