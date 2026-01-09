import React, { useState } from "react";

function ToDoList() {
    const [saisie, setSaisie] = useState(""); // Champ de saisie
    const [tableau, setTableau] = useState([]); // La liste de tâches

    // On ajoute la saisie au tableau qui contient les autres tâches
    const ajouter = () => {
        setTableau([...tableau, saisie]); // On ajoute ce qui est écrit dans le champ de saisie
        setSaisie(""); // On vide le champ de saisie
    };

    return (
        <div>
            <input 
                value={saisie}  // La valeur de l'input est celle de la saisie
                onChange={(e) => setSaisie(e.target.value)} // Mise à jour de la variable saisie avec setSaisie
            />
            <button onClick={ajouter}>Ajouter</button> {/* Bouton où quand on clique ça ajoute la valeur saisie au tableau des tâches */}

            <ul> {/* On met ul pour avoir une liste pour répertorier les différentes tâches */}
                {tableau.map((tache, index) => ( 
                    /* On utilise tableau.map pour pour avoir le bouton suprimer à côté de chaque tâches,
                    et on parcourt le tableau pour afficher chaque tâche sous forme de li */
                    <li key={index}> {/* Là on met li pour pouvoir lister chaque tâche qu'on ajoute */}
                        {tache}
                        <button onClick={() => setTableau(tableau.filter((_, i) => i !== index))}>
                            X
                        </button> {/* Quand on clique sur X ça supprime la tâche dans le tableau,
                        la liste se met à jour avec setTableau, 
                        le .filter est utilisé pour retirer la tâche en fontion de son index */}
                    </li>
                ))}
            </ul> 
        </div>
    );
}

export default ToDoList;