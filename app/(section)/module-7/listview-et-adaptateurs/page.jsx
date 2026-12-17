import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Le ListView et les adaptateurs",
    description: "Le rôle d'un ListView, de son adaptateur et de sa source de données.",
    keywords: ["listview", "adaptateur", "arrayadapter", "source de données"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Afficher une liste</h2>
            <p>
                Beaucoup d'applications affichent des listes: des contacts, des messages, des produits. Le widget
                <IC> ListView</IC> affiche une liste d'items défilante dans laquelle l'utilisateur peut toucher un item.
            </p>
            <p>Un <IC>ListView</IC> fonctionne avec trois éléments:</p>
            <ul>
                <li><strong>La source de données</strong>: la collection d'objets à afficher, par exemple une <IC>ArrayList</IC>.</li>
                <li>
                    <strong>L'adaptateur</strong>: l'intermédiaire entre les données et le <IC>ListView</IC>. Il indique combien il
                    y a d'items et fabrique la vue de chacun à partir d'un layout d'item.
                </li>
                <li><strong>Le ListView</strong>: il se contente d'afficher les vues que lui fournit l'adaptateur et de signaler les touchers.</li>
            </ul>
            <p>Autrement dit: source de données → adaptateur → ListView.</p>
        </section>

        <section>
            <h2>L'adaptateur ArrayAdapter</h2>
            <p>
                Android fournit un adaptateur prêt à l'emploi, <IC>ArrayAdapter</IC>. Il reçoit une liste d'objets et affiche
                chacun dans un layout d'item qui ne contient qu'un <IC>TextView</IC>. Le texte affiché est celui que retourne la
                fonction <IC>toString()</IC> de l'objet. Android fournit aussi ce layout:
                <IC> android.R.layout.simple_list_item_1</IC>.
            </p>
            <p>
                Aux modules 8 et 9, nous créerons nos propres adaptateurs pour afficher des items plus riches, avec une image et
                plusieurs lignes de texte.
            </p>
        </section>

        <section>
            <h2>Garder la liste à jour</h2>
            <p>
                L'adaptateur ne surveille pas sa source de données. Chaque fois qu'on ajoute, retire ou modifie un élément de la
                liste, il faut l'avertir en appelant <IC>notifyDataSetChanged()</IC>; sinon, l'écran n'est pas mis à jour.
            </p>
            <ColoredBox title="ListView ou RecyclerView?">
                Le <IC>RecyclerView</IC> est le successeur du <IC>ListView</IC>: plus performant et plus souple, mais aussi plus
                complexe à mettre en place. Les deux reposent sur les mêmes idées (source de données, adaptateur, layout d'item).
                Ce que vous apprenez avec le <IC>ListView</IC> vous servira directement si vous utilisez un
                <IC> RecyclerView</IC> plus tard.
            </ColoredBox>
        </section>
    </>
}
