package com.collegelacite.pokemon   // Remplacez par le nom de paquet de votre projet

import android.app.Activity
import android.view.View
import android.view.ViewGroup
import android.widget.ArrayAdapter
import android.widget.ImageView
import android.widget.TextView

// Adaptateur qui remplit le layout item_list_pokemon.xml pour chaque pokémon de la liste.
class AdaptateurDePokemon(
    private val context: Activity,
    private val pokemons: ArrayList<Pokemon>
) : ArrayAdapter<Pokemon>(context, R.layout.item_list_pokemon, pokemons) {

    override fun getView(position: Int, convertView: View?, parent: ViewGroup): View {
        // Réutiliser la vue d'un item sorti de l'écran, sinon en créer une
        val vue = convertView
            ?: context.layoutInflater.inflate(R.layout.item_list_pokemon, parent, false)

        val pokemon = pokemons[position]

        val imageView = vue.findViewById<ImageView>(R.id.imageView)
        pokemon.intoImageView(imageView)
        imageView.contentDescription = pokemon.nomFrançais

        vue.findViewById<TextView>(R.id.nomTextView).text = pokemon.nomFrançais
        vue.findViewById<TextView>(R.id.typeTextView).text = pokemon.type
        vue.findViewById<TextView>(R.id.descTextView).text = pokemon.description

        return vue
    }
}
