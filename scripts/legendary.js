// scripts/legendary.js - Guaranteed legendary Pokémon loader
const legendaryPokemon = [
  "articuno", "zapdos", "moltres", "mewtwo", "raikou", "entei", "suicune",
  "lugia", "ho-oh", "regirock", "regice", "registeel", "kyogre", "groudon",
  "rayquaza", "uxie", "mesprit", "azelf", "dialga", "palkia", "heatran",
  "regigigas", "giratina", "cresselia", "tornadus", "thundurus", "reshiram",
  "zekrom", "landorus", "kyurem", "xerneas", "yveltal", "zygarde",
  "solgaleo", "lunala", "necrozma", "zacian", "zamazenta", "eternatus",
  "koraidon", "miraidon"
];

function initLegendaries() {
  loadPokemon(legendaryPokemon, "legendary-list");
}

// Dual guard: runs immediately or on DOMContentLoaded so cards never disappear
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLegendaries);
} else {
  initLegendaries();
}
