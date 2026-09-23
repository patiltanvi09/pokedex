// scripts/main.js - Starters loader
const starters = {
  grass: ["bulbasaur", "chikorita", "treecko", "turtwig", "snivy", "chespin", "rowlet", "grookey", "sprigatito"],
  fire: ["charmander", "cyndaquil", "torchic", "chimchar", "tepig", "fennekin", "litten", "scorbunny", "fuecoco"],
  water: ["squirtle", "totodile", "mudkip", "piplup", "oshawott", "froakie", "popplio", "sobble", "quaxly"]
};

function initStarters() {
  for (const type in starters) {
    loadPokemon(starters[type], `${type}-list`);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStarters);
} else {
  initStarters();
}
