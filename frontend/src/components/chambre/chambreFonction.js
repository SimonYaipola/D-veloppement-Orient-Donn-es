function Chambre({ chambre, onModifier, onSupprimer }) {
    return (
        <tr>
            <td>{chambre.numero_chambre}</td>
            <td>{chambre.type_chambre.nom_type}</td>
            <td>{chambre.disponible_reservation ? "Disponible" : "Non disponible"}</td>
            <td>{chambre.autre_informations}</td>
            <td>
                <button className="btn-modifier" onClick={() => onModifier(chambre)}>Modifier</button>
                <button className="btn-supprimer" onClick={() => onSupprimer(chambre)}>Supprimer</button>
            </td>
        </tr>
    );
}

export default Chambre;