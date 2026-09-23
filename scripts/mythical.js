// scripts/mythical.js - Mythical Pokémon loader
const mythicalPokemon = [
  "mew", "celebi", "jirachi", "deoxys", "manaphy", "darkrai", "shaymin",
  "victini", "genesect", "diancie", "hoopa", "volcanion", "magearna",
  "marshadow", "zeraora", "meltan", "melmetal", "zarude"
];

function initMythicals() {
  loadPokemon(mythicalPokemon, "mythical-list");
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMythicals);
} else {
  initMythicals();
}
