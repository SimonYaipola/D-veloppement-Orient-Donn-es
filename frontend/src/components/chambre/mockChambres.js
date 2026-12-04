import { mockTypesChambre } from "../typeChambre/mockTypesChambre";

export const mockChambres = [
    {
        idChambre: "1e9a4c72-6b35-4f18-9d20-7c8e5a3b1f46",
        numero_chambre: 12,
        disponible_reservation: true,
        autre_informations: "Vue sur le fleuve",
        type_chambre: mockTypesChambre[0],
    },
    {
        idChambre: "d47b2f05-8c61-4ea9-b3f4-2a6d9e0c7b58",
        numero_chambre: 20,
        disponible_reservation: false,
        autre_informations: null,
        type_chambre: mockTypesChambre[1],
    },
];