package com.collegelacite.pokemon   // Remplacez par le nom de paquet de votre projet

import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.collegelacite.pokemon.databinding.ActivityMainBinding   // Idem

// Point de départ de l'évaluation formative 10:
// affiche la liste des pokémons et le nom du pokémon touché dans un Toast.
class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    // Source de données
    private lateinit var listeDePokemons: ArrayList<Pokemon>

    // Adaptateur
    private lateinit var adaptateur: AdaptateurDePokemon

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(binding.main) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        // Lire les pokémons et les afficher dans le ListView
        listeDePokemons = Pokemon.lireDonnées(this)
        adaptateur = AdaptateurDePokemon(this, listeDePokemons)
        binding.listView.adapter = adaptateur

        // Afficher le nom du pokémon touché
        binding.listView.setOnItemClickListener { _, _, position, _ ->
            val pokemon = listeDePokemons[position]
            Toast.makeText(this, pokemon.nomFrançais, Toast.LENGTH_SHORT).show()
        }
    }
}
