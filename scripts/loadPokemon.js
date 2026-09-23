// scripts/loadPokemon.js - Master Pokédex Engine
// Includes: PokeAPI ID Resolver, Live Modal, Real Audio Cries, Shiny Toggles, Evolution Tree, and Live Search

const POKEMON_MASTER_DATABASE = {
  // Starters
  "bulbasaur": { id: 1, type: "grass" }, "chikorita": { id: 152, type: "grass" }, "treecko": { id: 252, type: "grass" },
  "turtwig": { id: 387, type: "grass" }, "snivy": { id: 495, type: "grass" }, "chespin": { id: 650, type: "grass" },
  "rowlet": { id: 722, type: "grass" }, "grookey": { id: 810, type: "grass" }, "sprigatito": { id: 906, type: "grass" },
  "charmander": { id: 4, type: "fire" }, "cyndaquil": { id: 155, type: "fire" }, "torchic": { id: 255, type: "fire" },
  "chimchar": { id: 390, type: "fire" }, "tepig": { id: 498, type: "fire" }, "fennekin": { id: 653, type: "fire" },
  "litten": { id: 725, type: "fire" }, "scorbunny": { id: 813, type: "fire" }, "fuecoco": { id: 909, type: "fire" },
  "squirtle": { id: 7, type: "water" }, "totodile": { id: 158, type: "water" }, "mudkip": { id: 258, type: "water" },
  "piplup": { id: 393, type: "water" }, "oshawott": { id: 501, type: "water" }, "froakie": { id: 656, type: "water" },
  "popplio": { id: 728, type: "water" }, "sobble": { id: 816, type: "water" }, "quaxly": { id: 912, type: "water" },

  // Legendaries (All Official Artwork IDs)
  "articuno": { id: 144, type: "ice" }, "zapdos": { id: 145, type: "electric" }, "moltres": { id: 146, type: "fire" },
  "mewtwo": { id: 150, type: "psychic" }, "raikou": { id: 243, type: "electric" }, "entei": { id: 244, type: "fire" },
  "suicune": { id: 245, type: "water" }, "lugia": { id: 249, type: "psychic" }, "ho-oh": { id: 250, type: "fire" },
  "regirock": { id: 377, type: "rock" }, "regice": { id: 378, type: "ice" }, "registeel": { id: 379, type: "steel" },
  "kyogre": { id: 382, type: "water" }, "groudon": { id: 383, type: "ground" }, "rayquaza": { id: 384, type: "dragon" },
  "uxie": { id: 480, type: "psychic" }, "mesprit": { id: 481, type: "psychic" }, "azelf": { id: 482, type: "psychic" },
  "dialga": { id: 483, type: "steel" }, "palkia": { id: 484, type: "water" }, "heatran": { id: 485, type: "fire" },
  "regigigas": { id: 486, type: "normal" }, "giratina": { id: 487, type: "ghost" }, "cresselia": { id: 488, type: "psychic" },
  "tornadus": { id: 641, type: "flying" }, "thundurus": { id: 642, type: "electric" }, "reshiram": { id: 643, type: "dragon" },
  "zekrom": { id: 644, type: "dragon" }, "landorus": { id: 645, type: "ground" }, "kyurem": { id: 646, type: "dragon" },
  "xerneas": { id: 716, type: "fairy" }, "yveltal": { id: 717, type: "dark" }, "zygarde": { id: 718, type: "dragon" },
  "solgaleo": { id: 791, type: "steel" }, "lunala": { id: 792, type: "psychic" }, "necrozma": { id: 800, type: "psychic" },
  "zacian": { id: 888, type: "fairy" }, "zamazenta": { id: 889, type: "fighting" }, "eternatus": { id: 890, type: "poison" },
  "koraidon": { id: 1007, type: "fighting" }, "miraidon": { id: 1008, type: "electric" },

  // Mythicals
  "mew": { id: 151, type: "psychic" }, "celebi": { id: 251, type: "psychic" }, "jirachi": { id: 385, type: "steel" },
  "deoxys": { id: 386, type: "psychic" }, "manaphy": { id: 490, type: "water" }, "darkrai": { id: 491, type: "dark" },
  "shaymin": { id: 492, type: "grass" }, "victini": { id: 494, type: "fire" }, "genesect": { id: 649, type: "bug" },
  "diancie": { id: 719, type: "rock" }, "hoopa": { id: 720, type: "psychic" }, "volcanion": { id: 721, type: "fire" },
  "magearna": { id: 801, type: "steel" }, "marshadow": { id: 802, type: "fighting" }, "zeraora": { id: 807, type: "electric" },
  "meltan": { id: 808, type: "steel" }, "melmetal": { id: 809, type: "steel" }, "zarude": { id: 893, type: "dark" },

  // Pseudos
  "dragonite": { id: 149, type: "dragon" }, "tyranitar": { id: 248, type: "rock" }, "salamence": { id: 373, type: "dragon" },
  "metagross": { id: 376, type: "steel" }, "garchomp": { id: 445, type: "dragon" }, "hydreigon": { id: 635, type: "dark" },
  "goodra": { id: 706, type: "dragon" }, "kommo-o": { id: 784, type: "dragon" }, "dragapult": { id: 887, type: "dragon" },
  "baxcalibur": { id: 998, type: "dragon" },

  // Regional forms
  "raichu-alola": { id: 10100, type: "electric" }, "ninetales-alola": { id: 10103, type: "ice" }, "marowak-alola": { id: 10105, type: "fire" },
  "exeggutor-alola": { id: 10107, type: "grass" }, "meowth-galar": { id: 10158, type: "steel" }, "zigzagoon-galar": { id: 10161, type: "dark" },
  "ponyta-galar": { id: 10163, type: "psychic" }, "slowbro-galar": { id: 10165, type: "poison" }, "weezing-galar": { id: 10167, type: "poison" },
  "growlithe-hisui": { id: 10229, type: "fire" }, "zorua-hisui": { id: 10231, type: "normal" }, "zoroark-hisui": { id: 10232, type: "normal" },
  "braviary-hisui": { id: 10233, type: "psychic" }, "lilligant-hisui": { id: 10234, type: "grass" }, "sneasel-hisui": { id: 10236, type: "fighting" },
  "samurott-hisui": { id: 10237, type: "water" }, "avalugg-hisui": { id: 10238, type: "ice" }
};

const TYPE_PALETTE = {
  grass: "#22c55e", fire: "#f97316", water: "#38bdf8", electric: "#eab308",
  ice: "#06b6d4", psychic: "#ec4899", dark: "#475569", dragon: "#6366f1",
  steel: "#94a3b8", rock: "#b45309", ghost: "#8b5cf6", fighting: "#dc2626",
  poison: "#a855f7", ground: "#d97706", bug: "#84cc16", fairy: "#f43f5e", normal: "#64748b"
};

const pokeCache = new Map();
const evoCache = new Map();
let currentModalPokemon = null;
let isShinyView = false;
const audioPlayer = new Audio();

function formatPokemonName(name) {
  return name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function getArtworkUrl(name, id = null, isShiny = false) {
  const meta = POKEMON_MASTER_DATABASE[name.toLowerCase()];
  const resolvedId = id || (meta ? meta.id : null);
  if (resolvedId) {
    const folder = isShiny ? 'shiny' : '';
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${folder ? folder + '/' : ''}${resolvedId}.png`;
  }
  return `https://img.pokemondb.net/artwork/large/${name.toLowerCase()}.jpg`;
}

// ==========================================
// CARD GENERATION
// ==========================================
function createPokemonCard(name, customId = null) {
  const meta = POKEMON_MASTER_DATABASE[name.toLowerCase()] || { id: customId || 1, type: "normal" };
  const card = document.createElement('div');
  card.className = 'pokemon-card';
  card.setAttribute('data-name', name.toLowerCase());

  const formattedName = formatPokemonName(name);
  const imageUrl = getArtworkUrl(name, meta.id, false);
  const typeColor = TYPE_PALETTE[meta.type] || '#64748b';

  card.innerHTML = `
    <span class="card-id">#${String(meta.id).padStart(3, '0')}</span>
    <img 
      src="${imageUrl}" 
      alt="${formattedName}" 
      loading="lazy"
      onerror="this.onerror=null; this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';"
    >
    <h3>${formattedName}</h3>
    <span class="card-type" style="background:${typeColor}; color:#fff;">${meta.type}</span>
  `;

  card.addEventListener('click', () => {
    openInspectModal(name, meta.id);
  });

  return card;
}

function loadPokemon(pokemonArray, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  pokemonArray.forEach(entry => {
    const name = typeof entry === 'string' ? entry : entry.name;
    const id = typeof entry === 'object' ? entry.id : null;
    fragment.appendChild(createPokemonCard(name, id));
  });

  container.appendChild(fragment);
}

// ==========================================
// DYNAMIC MODAL INJECTOR & LOGIC
// ==========================================
function ensureModalDOM() {
  if (document.getElementById('pokeInspectModal')) return;

  const modalHtml = `
    <div id="pokeInspectModal" class="poke-modal-backdrop hidden">
      <div class="poke-modal-box">
        <button id="modalCloseBtn" class="modal-close-btn">✕</button>
        
        <div class="modal-header-hero">
          <div class="modal-artwork-wrap">
            <img id="modalPokeImg" src="" alt="Pokemon Artwork">
          </div>
          <div class="modal-hero-details">
            <div class="modal-pill-row">
              <span id="modalPokeId" style="font-family:monospace; font-size:11px; color:#f59e0b; font-weight:700;">#000</span>
              <span id="modalPokeType" class="card-type">TYPE</span>
            </div>
            <h2 id="modalPokeName">Pokémon</h2>
            
            <div class="modal-btn-row">
              <button id="btnModalShiny" class="modal-action-btn">✨ Toggle Shiny</button>
              <button id="btnModalCry" class="modal-action-btn">🔊 Play Cry</button>
              <button id="btnModalBattle" class="modal-action-btn" style="background:#dc2626;">⚔️ Battle</button>
            </div>
          </div>
        </div>

        <div class="modal-body">
          <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:12px;">
            <span style="color:#94a3b8;">Base Stat Total: <strong id="modalPokeBST" style="color:#f59e0b;">0</strong></span>
            <span id="modalPhysMetrics" style="color:#94a3b8;">Height: -- | Weight: --</span>
          </div>

          <div id="modalStatBars"></div>

          <div class="evo-container">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:11px; font-weight:700; color:#f59e0b; text-transform:uppercase;">🧬 Evolutionary Lineage</span>
              <span id="modalEvoStatus" style="font-size:10px; color:#94a3b8;">Querying chain...</span>
            </div>
            <div id="modalEvoTree" class="evo-tree-row"></div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);

  document.getElementById('modalCloseBtn').addEventListener('click', closeInspectModal);
  document.getElementById('pokeInspectModal').addEventListener('click', (e) => {
    if (e.target.id === 'pokeInspectModal') closeInspectModal();
  });

  document.getElementById('btnModalShiny').addEventListener('click', () => {
    if (!currentModalPokemon) return;
    isShinyView = !isShinyView;
    document.getElementById('modalPokeImg').src = getArtworkUrl(currentModalPokemon.name, currentModalPokemon.id, isShinyView);
  });

  document.getElementById('btnModalCry').addEventListener('click', async () => {
    if (!currentModalPokemon) return;
    const details = await fetchPokemonDetails(currentModalPokemon.id || currentModalPokemon.name);
    if (details?.cries?.latest) {
      audioPlayer.src = details.cries.latest;
      audioPlayer.currentTime = 0;
      audioPlayer.play().catch(() => {});
    }
  });

  document.getElementById('btnModalBattle').addEventListener('click', () => {
    if (!currentModalPokemon) return;
    closeInspectModal();
    if (window.startStadiumBattle) {
      window.startStadiumBattle(currentModalPokemon);
    }
  });
}

async function fetchPokemonDetails(idOrName) {
  const key = String(idOrName).toLowerCase();
  if (pokeCache.has(key)) return pokeCache.get(key);
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${key}`);
    if (!res.ok) return null;
    const data = await res.json();
    pokeCache.set(key, data);
    return data;
  } catch (err) {
    return null;
  }
}

async function fetchEvolutionTree(speciesUrl) {
  if (evoCache.has(speciesUrl)) return evoCache.get(speciesUrl);
  try {
    const res = await fetch(speciesUrl);
    const species = await res.json();
    if (!species?.evolution_chain?.url) return null;
    const evoRes = await fetch(species.evolution_chain.url);
    const evoData = await evoRes.json();
    evoCache.set(speciesUrl, evoData);
    return evoData;
  } catch (err) {
    return null;
  }
}

function parseEvoStages(chainNode) {
  const stages = [];
  function traverse(node) {
    if (!node) return;
    const name = node.species.name;
    const match = POKEMON_MASTER_DATABASE[name.toLowerCase()];
    stages.push({
      name: name,
      id: match ? match.id : null,
      trigger: node.evolution_details?.[0]?.min_level ? `Lv. ${node.evolution_details[0].min_level}` : 'Evolves'
    });
    if (node.evolves_to?.length) {
      node.evolves_to.forEach(child => traverse(child));
    }
  }
  traverse(chainNode);
  return stages;
}

async function openInspectModal(name, id) {
  ensureModalDOM();
  currentModalPokemon = { name, id };
  isShinyView = false;

  const modal = document.getElementById('pokeInspectModal');
  const imgEl = document.getElementById('modalPokeImg');
  const nameEl = document.getElementById('modalPokeName');
  const idEl = document.getElementById('modalPokeId');
  const typeEl = document.getElementById('modalPokeType');
  const statBarsEl = document.getElementById('modalStatBars');
  const bstEl = document.getElementById('modalPokeBST');
  const metricsEl = document.getElementById('modalPhysMetrics');
  const evoStatus = document.getElementById('modalEvoStatus');
  const evoTree = document.getElementById('modalEvoTree');

  imgEl.src = getArtworkUrl(name, id, false);
  nameEl.textContent = formatPokemonName(name);
  idEl.textContent = `#${String(id).padStart(3, '0')}`;

  const meta = POKEMON_MASTER_DATABASE[name.toLowerCase()] || { type: 'normal' };
  typeEl.textContent = meta.type.toUpperCase();
  typeEl.style.background = TYPE_PALETTE[meta.type] || '#64748b';

  // Default Stats Placeholder
  renderModalStats([
    { name: 'HP', val: 70 }, { name: 'Attack', val: 75 }, { name: 'Defense', val: 70 },
    { name: 'Sp. Atk', val: 75 }, { name: 'Sp. Def', val: 70 }, { name: 'Speed', val: 70 }
  ]);

  evoStatus.textContent = 'Tracing mutations...';
  evoTree.innerHTML = '<span style="font-size:11px; color:#94a3b8;">Loading chain...</span>';

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Live PokeAPI Query
  const details = await fetchPokemonDetails(id || name);
  if (details) {
    metricsEl.textContent = `Height: ${(details.height / 10).toFixed(1)}m | Weight: ${(details.weight / 10).toFixed(1)}kg`;
    
    if (details.stats) {
      const liveStats = details.stats.map(s => {
        let label = s.stat.name.toUpperCase();
        if (label === 'SPECIAL-ATTACK') label = 'Sp. Atk';
        if (label === 'SPECIAL-DEFENSE') label = 'Sp. Def';
        return { name: label, val: s.base_stat };
      });
      renderModalStats(liveStats);
    }

    if (details.species?.url) {
      const evoData = await fetchEvolutionTree(details.species.url);
      if (evoData?.chain) {
        const stages = parseEvoStages(evoData.chain);
        evoStatus.textContent = `${stages.length} Stages`;
        evoTree.innerHTML = '';
        stages.forEach((stage, idx) => {
          if (idx > 0) {
            const arrow = document.createElement('div');
            arrow.className = 'evo-arrow';
            arrow.innerHTML = `→<br><span style="font-size:8px;">${stage.trigger}</span>`;
            evoTree.appendChild(arrow);
          }
          const node = document.createElement('div');
          node.className = `evo-node ${stage.name.toLowerCase() === name.toLowerCase() ? 'active' : ''}`;
          node.innerHTML = `
            <img src="${getArtworkUrl(stage.name, stage.id, false)}" alt="${stage.name}">
            <span>${formatPokemonName(stage.name)}</span>
          `;
          node.addEventListener('click', () => {
            openInspectModal(stage.name, stage.id);
          });
          evoTree.appendChild(node);
        });
      } else {
        evoStatus.textContent = 'Single stage';
        evoTree.innerHTML = '<span style="font-size:11px; color:#94a3b8;">No known evolutions</span>';
      }
    }
  }
}

function renderModalStats(stats) {
  let bst = 0;
  const container = document.getElementById('modalStatBars');
  container.innerHTML = stats.map(s => {
    bst += s.val;
    const pct = Math.min(100, Math.round((s.val / 200) * 100));
    return `
      <div class="stat-row">
        <span style="width:55px; color:#cbd5e1;">${s.name}</span>
        <div class="stat-track">
          <div class="stat-fill" style="width:${pct}%;"></div>
        </div>
        <strong style="width:30px; text-align:right; color:#fff;">${s.val}</strong>
      </div>
    `;
  }).join('');
  document.getElementById('modalPokeBST').textContent = bst;
}

function closeInspectModal() {
  const modal = document.getElementById('pokeInspectModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}
