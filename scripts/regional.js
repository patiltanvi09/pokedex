// scripts/regional.js - Regional Form Pokémon loader
const regionalPokemon = [
  "raichu-alola", "ninetales-alola", "marowak-alola", "exeggutor-alola",
  "meowth-galar", "zigzagoon-galar", "ponyta-galar", "slowbro-galar", "weezing-galar",
  "growlithe-hisui", "zorua-hisui", "zoroark-hisui", "braviary-hisui", "lilligant-hisui",
  "sneasel-hisui", "samurott-hisui", "avalugg-hisui"
];

function initRegionals() {
  loadPokemon(regionalPokemon, "regional-list");
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRegionals);
} else {
  initRegionals();
}