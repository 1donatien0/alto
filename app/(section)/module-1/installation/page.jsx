import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";

import imgAccueil from "@/public/img/module-1/accueil-android-studio.png";
import imgSdk from "@/public/img/module-1/sdk-manager.png";
import imgMaj from "@/public/img/module-1/desactiver-mises-a-jour.png";
import imgMateriel from "@/public/img/module-1/avd-materiel.png";
import imgImage from "@/public/img/module-1/avd-image-systeme.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Installation d'Android Studio",
    description: "Installation et configuration d'Android Studio, du SDK Android et des appareils virtuels utilisés dans le cours.",
    keywords: ["android studio", "installation", "sdk", "avd", "émulateur"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Télécharger et installer Android Studio</h2>
            <p>
                Pour que tout le monde travaille dans le même environnement durant la session, nous utilisons une version précise
                d'Android Studio: <strong>Android Studio Meerkat 2024.3.1</strong>. Cette version n'est plus la plus récente; vous
                la trouverez dans l'archive des versions sur le site officiel
                (<a href="https://developer.android.com/studio/archive" target="_blank" rel="noopener noreferrer">developer.android.com/studio/archive</a>).
            </p>
            <ol>
                <li>
                    Téléchargez le fichier d'installation correspondant à votre système d'exploitation. Le fichier est
                    volumineux: prévoyez du temps pour le téléchargement et l'installation.
                </li>
                <li>
                    Lancez l'installation et acceptez les étapes proposées. Assurez-vous que les composants
                     <strong>Android Studio</strong> et <strong>Android Virtual Device</strong> sont cochés.
                </li>
                <li>
                    S'il s'agit d'une première installation, l'assistant <em>Android Studio Setup Wizard</em> s'ouvre et configure
                    votre ordinateur. Acceptez les options proposées. Si une version d'Android Studio était déjà installée,
                    l'assistant ne s'affiche pas.
                </li>
            </ol>
            <p>
                Une fois l'installation terminée, Android Studio affiche sa fenêtre d'accueil. Vous pouvez changer le thème de
                couleur dans l'onglet <em>Customize</em>.
            </p>
            <Image src={imgAccueil} alt="Fenêtre d'accueil d'Android Studio avec les boutons New Project, Open et Get from VCS" />
            <ColoredBox title="macOS et Linux">
                Les étapes ci-dessus décrivent l'installation sous Windows. Si vous utilisez macOS ou Linux, suivez les
                instructions du chapitre 2 du livre de référence.
            </ColoredBox>
        </section>

        <section>
            <h2>Configurer le SDK Android</h2>
            <p>
                Le SDK (<em>Software Development Kit</em>) contient les bibliothèques et les outils nécessaires pour compiler une
                application pour une version donnée d'Android. Dans ce cours, nos projets viseront au minimum
                l'<strong>API 26</strong> (Android 8.0 <em>Oreo</em>), ce qui permet de les installer sur la quasi-totalité des
                appareils encore en circulation.
            </p>
            <ol>
                <li>
                    Dans la fenêtre d'accueil, cliquez sur <em>More Actions</em> puis sur <em>SDK Manager</em>. Si le panneau
                    affiche une erreur sur le répertoire d'installation du SDK, cliquez sur <em>Edit</em> pour la corriger.
                </li>
                <li>
                    Dans l'onglet <em>SDK Platforms</em>, cochez <strong>Android 8.0 ("Oreo") – API Level 26</strong> puis
                    cliquez sur <em>Apply</em>.
                </li>
                <li>
                    Dans l'onglet <em>SDK Tools</em>, assurez-vous que les outils suivants sont installés et à jour:
                    <ul>
                        <li>Android SDK Build-Tools</li>
                        <li>Android Emulator</li>
                        <li>Android SDK Platform-Tools</li>
                        <li>Android Emulator hypervisor driver (ordinateurs Windows avec processeur Intel ou AMD)</li>
                    </ul>
                </li>
            </ol>
            <Image src={imgSdk} alt="Panneau SDK Platforms du SDK Manager d'Android Studio" />
        </section>

        <section>
            <h2>Désactiver les mises à jour automatiques</h2>
            <p>
                Pour éviter qu'une mise à jour change votre environnement en cours de session, désactivez les mises à jour
                automatiques:
            </p>
            <ol>
                <li>Dans la fenêtre d'accueil, ouvrez l'onglet <em>Customize</em> puis cliquez sur <em>All settings…</em></li>
                <li>Allez dans <em>Appearance &amp; Behavior → System Settings → Updates</em>.</li>
                <li>Décochez <em>Check for IDE updates</em> et <em>Check for plugin updates</em>, puis cliquez sur <em>OK</em>.</li>
            </ol>
            <Image src={imgMaj} alt="Paramètres de mise à jour d'Android Studio avec les deux cases décochées" />
        </section>

        <section>
            <h2>Créer les appareils virtuels</h2>
            <p>
                Un AVD (<em>Android Virtual Device</em>) est un émulateur qui reproduit un appareil Android sur votre ordinateur.
                Nous allons en créer deux: un téléphone et une tablette.
            </p>
            <ol>
                <li>Dans la fenêtre d'accueil, cliquez sur <em>More Actions → Virtual Device Manager</em>.</li>
                <li>Cliquez sur le bouton <strong>+</strong> pour créer un nouvel appareil.</li>
                <li>Dans la catégorie <em>Phone</em>, sélectionnez le <strong>Pixel 5</strong> puis cliquez sur <em>Next</em>.</li>
            </ol>
            <Image src={imgMateriel} alt="Sélection du matériel Pixel 5 dans la catégorie Phone" />
            <ol start={4}>
                <li>
                    Choisissez l'image système <strong>Oreo / API 26 / x86_64 / Android 8.0 (Google APIs)</strong> et cliquez sur
                    le lien de téléchargement à côté de celle-ci. Sur un Mac avec puce Apple (M1, M2, etc.), choisissez plutôt la
                    version <strong>arm64-v8a</strong>.
                </li>
                <li>Une fois le téléchargement terminé, sélectionnez l'image, cliquez sur <em>Next</em>, puis sur <em>Finish</em>.</li>
            </ol>
            <Image src={imgImage} alt="Sélection de l'image système Oreo API 26" />
            <p>
                Répétez ensuite les mêmes étapes pour créer une tablette: choisissez la <strong>Pixel Tablet</strong> dans la
                catégorie <em>Tablet</em> et la même image système. Vous n'aurez pas à la télécharger une deuxième fois.
            </p>
            <p>
                Le <em>Device Manager</em> devrait maintenant afficher vos deux appareils virtuels. Votre environnement est prêt!
            </p>
        </section>
    </>
}
