function TypeChambre({ typeChambre, onModifier, onSupprimer }) {
    return (
        <tr>
            <td>{typeChambre.nom_type}</td>
            <td>
                {typeChambre.prix_plafond === null
                    ? `À partir de ${typeChambre.prix_plancher} $`
                    : `De ${typeChambre.prix_plancher} $ à ${typeChambre.prix_plafond} $`}
            </td>
            <td>{typeChambre.description_chambre}</td>
            <td>
                <button className="btn-modifier" onClick={() => onModifier(typeChambre)}>Modifier</button>
                <button className="btn-supprimer" onClick={() => onSupprimer(typeChambre)}>Supprimer</button>
            </td>
        </tr>
    );
}

export default TypeChambre;