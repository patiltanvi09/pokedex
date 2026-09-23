// scripts/pseudo.js - Pseudo-Legendary Pokémon loader
const pseudoLegendaryPokemon = [
  "dragonite", "tyranitar", "salamence", "metagross", "garchomp",
  "hydreigon", "goodra", "kommo-o", "dragapult", "baxcalibur"
];

function initPseudos() {
  loadPokemon(pseudoLegendaryPokemon, "pseudo-list");
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPseudos);
} else {
  initPseudos();
}
