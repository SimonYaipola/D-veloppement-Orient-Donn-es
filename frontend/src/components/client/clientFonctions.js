function Client({ client, onModifier, onSupprimer }) {
    return (
        <tr>
            <td>{client.prenom_client}</td>
            <td>{client.nom_client}</td>
            <td>{client.adresse_client}</td>
            <td>{client.mobile_client}</td>
            <td>
                <button className="btn-modifier" onClick={() => onModifier(client)}>Modifier</button>
                <button className="btn-supprimer" onClick={() => onSupprimer(client)}>Supprimer</button>
            </td>
        </tr>
    );
}

export default Client;
