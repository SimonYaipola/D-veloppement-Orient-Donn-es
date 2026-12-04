import { useState } from "react";
import { mockTypesChambre } from "../typeChambre/mockTypesChambre";

const FormulaireChambre = ({ initial, texteBouton, onEnregistrer }) => {
    const [champs, setChamps] = useState({
        numero_chambre: initial?.numero_chambre ?? "",
        disponible_reservation: initial?.disponible_reservation ?? true,
        autre_informations: initial?.autre_informations ?? "",
        id_type_chambre: initial?.type_chambre.id_type_chambre ?? "",
    });

    const changer = (e) => {
        const { name, type, checked, value } = e.target;
        setChamps({ ...champs, [name]: type === "checkbox" ? checked : value });
    };

    const soumettre = (e) => {
        e.preventDefault();
        onEnregistrer({
            numero_chambre: Number(champs.numero_chambre),
            disponible_reservation: champs.disponible_reservation,
            autre_informations: champs.autre_informations.trim() || null,
            type_chambre: mockTypesChambre.find(
                (type) => type.id_type_chambre === champs.id_type_chambre
            ),
        });
    };

    return (
        <form onSubmit={soumettre}>
            <label>
                Numéro :{" "}
                <input type="number" name="numero_chambre" value={champs.numero_chambre} onChange={changer} required min="1" step="1" />
            </label>
            <br />
            <label>
                Type de chambre :{" "}
                <select name="id_type_chambre" value={champs.id_type_chambre} onChange={changer} required>
                    <option value="">Choisir…</option>
                    {mockTypesChambre.map((type) => (
                        <option key={type.id_type_chambre} value={type.id_type_chambre}>{type.nom_type}</option>
                    ))}
                </select>
            </label>
            <br />
            <label>
                <input type="checkbox" name="disponible_reservation" checked={champs.disponible_reservation} onChange={changer} />
                {" "}Disponible
            </label>
            <br />
            <label>
                Informations :{" "}
                <input name="autre_informations" value={champs.autre_informations} onChange={changer} />
            </label>
            <br />
            <button type="submit">{texteBouton}</button>
        </form>
    );
};

export default FormulaireChambre;