// scripts/battle.js - AI Stadium Battle Arena Engine with Trainer EXP & Win Streaks

const WebAudioFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  playAttack(isSuper = false) {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isSuper ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(isSuper ? 380 : 220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.16);
    } catch(e) {}
  },
  playVictory() {
    try {
      this.init();
      const now = this.ctx.currentTime;
      [440, 554, 659, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        gain.gain.setValueAtTime(0.2, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.2);
      });
    } catch(e) {}
  }
};

const trainerProfile = JSON.parse(localStorage.getItem('pokedex_trainer_data') || JSON.stringify({
  level: 1,
  currentExp: 0,
  nextExp: 100,
  streak: 0,
  bestStreak: 0
}));

function saveTrainer() {
  localStorage.setItem('pokedex_trainer_data', JSON.stringify(trainerProfile));
  updateTrainerHud();
}

function updateTrainerHud() {
  const streakEl = document.getElementById('arenaStreak');
  const levelEl = document.getElementById('arenaTrainerLevel');
  const expFill = document.getElementById('arenaExpFill');
  if (streakEl) streakEl.textContent = trainerProfile.streak;
  if (levelEl) levelEl.textContent = `Lv. ${trainerProfile.level}`;
  if (expFill) {
    const pct = Math.min(100, Math.round((trainerProfile.currentExp / trainerProfile.nextExp) * 100));
    expFill.style.width = `${pct}%`;
  }
}

let activeBattle = null;

function ensureBattleDOM() {
  if (document.getElementById('arenaModal')) return;

  const battleHtml = `
    <div id="arenaModal" class="arena-modal-backdrop hidden">
      <div class="arena-box">
        <div class="arena-header-bar">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:16px;">🏟️</span>
            <strong style="font-family:'Space Grotesk',monospace; font-size:14px; color:#fff;">Pokémon League Stadium</strong>
          </div>

          <div class="trainer-hud-widget">
            <span>🔥 Streak: <strong id="arenaStreak" class="trainer-streak">0</strong></span>
            <div>
              <span id="arenaTrainerLevel" style="color:#f59e0b; font-weight:700;">Lv. 1</span>
              <div class="trainer-exp-bar-wrap">
                <div id="arenaExpFill" class="trainer-exp-fill" style="width:0%;"></div>
              </div>
            </div>
          </div>

          <button id="arenaCloseBtn" class="modal-close-btn" style="position:static;">✕</button>
        </div>

        <div class="stadium-pitch">
          <!-- Opponent Bot -->
          <div class="battle-fighter-row fighter-bot">
            <div class="fighter-plate">
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
                <span id="botName" style="color:#fff;">Opponent</span>
                <span style="color:#f59e0b;">Lv. 50</span>
              </div>
              <div class="fighter-hp-track">
                <div id="botHpFill" class="fighter-hp-fill" style="width:100%;"></div>
              </div>
              <div style="font-size:10px; text-align:right; color:#94a3b8;" id="botHpText">100 / 100</div>
            </div>
            <img id="botSprite" src="" class="fighter-sprite" alt="Bot">
          </div>

          <!-- Player Champion -->
          <div class="battle-fighter-row fighter-player">
            <img id="playerSprite" src="" class="fighter-sprite" alt="Player">
            <div class="fighter-plate">
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
                <span id="playerName" style="color:#fff;">Champion</span>
                <span style="color:#f59e0b;">Lv. 50</span>
              </div>
              <div class="fighter-hp-track">
                <div id="playerHpFill" class="fighter-hp-fill" style="width:100%;"></div>
              </div>
              <div style="font-size:10px; text-align:right; color:#94a3b8;" id="playerHpText">100 / 100</div>
            </div>
          </div>
        </div>

        <div class="arena-dashboard">
          <div id="arenaCommentary" class="arena-commentary-box">
            ⚔️ Stadium Ready! Select an offensive command to commence battle.
          </div>
          <div id="arenaMoves" class="arena-moves-grid"></div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', battleHtml);

  document.getElementById('arenaCloseBtn').addEventListener('click', () => {
    document.getElementById('arenaModal').classList.add('hidden');
    document.body.style.overflow = '';
  });
}

window.startStadiumBattle = function(chosenPlayerPokemon = null) {
  ensureBattleDOM();
  updateTrainerHud();

  const allKeys = Object.keys(POKEMON_MASTER_DATABASE);
  const playerKey = chosenPlayerPokemon ? chosenPlayerPokemon.name.toLowerCase() : "charizard";
  const botPool = allKeys.filter(k => k !== playerKey);
  const botKey = botPool[Math.floor(Math.random() * botPool.length)];

  const playerMeta = POKEMON_MASTER_DATABASE[playerKey] || { id: 6, type: 'fire' };
  const botMeta = POKEMON_MASTER_DATABASE[botKey] || { id: 9, type: 'water' };

  activeBattle = {
    player: {
      name: playerKey,
      id: playerMeta.id,
      type: playerMeta.type,
      maxHp: 160,
      hp: 160,
      moves: [
        { name: "Primary STAB", power: 90, type: playerMeta.type },
        { name: "Quick Strike", power: 50, type: "normal" },
        { name: "Elemental Blast", power: 85, type: "dragon" },
        { name: "Hyper Beam", power: 100, type: "normal" }
      ]
    },
    bot: {
      name: botKey,
      id: botMeta.id,
      type: botMeta.type,
      maxHp: 160,
      hp: 160,
      moves: [
        { name: "Primary Strike", power: 90, type: botMeta.type },
        { name: "Counter Hit", power: 65, type: "normal" }
      ]
    },
    isPlayerTurn: true
  };

  document.getElementById('playerName').textContent = formatPokemonName(playerKey);
  document.getElementById('playerSprite').src = getArtworkUrl(playerKey, playerMeta.id, false);
  document.getElementById('botName').textContent = formatPokemonName(botKey);
  document.getElementById('botSprite').src = getArtworkUrl(botKey, botMeta.id, false);

  updateBattleHp();
  renderBattleMoves();

  const arenaModal = document.getElementById('arenaModal');
  arenaModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  logCommentary(`🏟️ Match Started! Opponent summoned <strong>${formatPokemonName(botKey)}</strong>!`);
};

function updateBattleHp() {
  const p = activeBattle.player;
  const b = activeBattle.bot;

  const pPct = Math.max(0, Math.round((p.hp / p.maxHp) * 100));
  const bPct = Math.max(0, Math.round((b.hp / b.maxHp) * 100));

  document.getElementById('playerHpFill').style.width = `${pPct}%`;
  document.getElementById('playerHpText').textContent = `${p.hp} / ${p.maxHp}`;
  document.getElementById('botHpFill').style.width = `${bPct}%`;
  document.getElementById('botHpText').textContent = `${b.hp} / ${b.maxHp}`;
}

function logCommentary(msg) {
  const box = document.getElementById('arenaCommentary');
  box.innerHTML += `<div>${msg}</div>`;
  box.scrollTop = box.scrollHeight;
}

function renderBattleMoves() {
  const container = document.getElementById('arenaMoves');
  container.innerHTML = '';
  activeBattle.player.moves.forEach(m => {
    const btn = document.createElement('button');
    btn.className = 'arena-move-btn';
    btn.innerHTML = `
      <span class="arena-move-name">${m.name}</span>
      <span class="arena-move-type">${m.type} • PWR ${m.power}</span>
    `;
    btn.addEventListener('click', () => executePlayerAttack(m));
    container.appendChild(btn);
  });
}

function executePlayerAttack(move) {
  if (!activeBattle || !activeBattle.isPlayerTurn) return;
  activeBattle.isPlayerTurn = false;

  const damage = Math.floor(move.power * 0.45 + Math.random() * 12);
  activeBattle.bot.hp = Math.max(0, activeBattle.bot.hp - damage);
  WebAudioFX.playAttack(damage > 45);
  updateBattleHp();
  logCommentary(`💥 Your <strong>${formatPokemonName(activeBattle.player.name)}</strong> used ${move.name} for <span style="color:#ef4444;">${damage}</span> damage!`);

  if (activeBattle.bot.hp <= 0) {
    handleBattleWin(true);
    return;
  }

  setTimeout(botCounterAttack, 900);
}

function botCounterAttack() {
  if (!activeBattle) return;
  const botMove = activeBattle.bot.moves[Math.floor(Math.random() * activeBattle.bot.moves.length)];
  const damage = Math.floor(botMove.power * 0.4 + Math.random() * 10);
  activeBattle.player.hp = Math.max(0, activeBattle.player.hp - damage);
  WebAudioFX.playAttack(false);
  updateBattleHp();
  logCommentary(`⚡ Bot's <strong>${formatPokemonName(activeBattle.bot.name)}</strong> used ${botMove.name} dealing <span style="color:#ef4444;">${damage}</span> damage!`);

  if (activeBattle.player.hp <= 0) {
    handleBattleWin(false);
    return;
  }

  activeBattle.isPlayerTurn = true;
}

function handleBattleWin(playerWon) {
  if (playerWon) {
    WebAudioFX.playVictory();
    trainerProfile.streak++;
    if (trainerProfile.streak > trainerProfile.bestStreak) trainerProfile.bestStreak = trainerProfile.streak;
    trainerProfile.currentExp += 50;

    if (trainerProfile.currentExp >= trainerProfile.nextExp) {
      trainerProfile.currentExp -= trainerProfile.nextExp;
      trainerProfile.level++;
      trainerProfile.nextExp = Math.round(trainerProfile.nextExp * 1.3);
      logCommentary(`🎉 <strong style="color:#f59e0b;">LEVEL UP!</strong> You reached Trainer Level ${trainerProfile.level}!`);
    }

    logCommentary(`🏆 <strong>VICTORY!</strong> Opponent fainted! +50 EXP gained!`);
  } else {
    trainerProfile.streak = 0;
    logCommentary(`💀 <strong>DEFEAT!</strong> Your Pokémon fainted. Streak reset.`);
  }

  saveTrainer();
}
