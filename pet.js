// pet.js - Multi-Pet Sanctuary for Story Quest (430-Star Total Economy)

const PET_CATALOG = {
  dragon:  { name: "Ember",     species: "Dragon",  stages: ["🥚", "🦎", "🐲", "🐉"] },
  unicorn: { name: "Starlight", species: "Unicorn", stages: ["🥚", "🐴", "🦄", "✨🦄✨"] },
  owl:     { name: "Hoot",      species: "Owl",     stages: ["🥚", "🐣", "🦉", "👑🦉"] },
  puppy:   { name: "Cosmo",     species: "Pup",     stages: ["🥚", "🐶", "🐕", "🚀🐶"] }
};

const PET_SHOP = [
  { id: "bow",     label: "Sparkle Bow",    icon: "🎀", cost: 10, type: "hat" },
  { id: "crown",   label: "Royal Crown",    icon: "👑", cost: 15, type: "hat" },
  { id: "glasses", label: "Cool Shades",    icon: "🕶️", cost: 15, type: "hat" },
  { id: "wizard",  label: "Wizard Hat",     icon: "🧙‍♂️", cost: 20, type: "hat" },
  { id: "rainbow", label: "Rainbow Sky",    icon: "🌈", cost: 15, type: "bg" },
  { id: "forest",  label: "Enchanted Wood", icon: "🌲", cost: 15, type: "bg" },
  { id: "castle",  label: "Magic Castle",   icon: "🏰", cost: 20, type: "bg" }
];

const ADOPTION_COST = 25;
const CARE_COST = 5;
const XP_PER_STAGE = 35; // 105 XP (55 stars care) + 25 stars adopt = 80 stars per pet

function initPetProfile(profile) {
  if (!profile) return null;
  if (typeof profile.spentStars !== "number") profile.spentStars = 0;
  if (!profile.ownedPets) profile.ownedPets = {};
  if (!profile.unlockedItems) profile.unlockedItems = [];
  if (!profile.activePetKey) profile.activePetKey = null;
  return profile;
}

function getEarnedStars(profile) {
  if (!profile) return 0;
  // Supports whichever field name your index.html profile uses
  if (typeof profile.stars === "number") return profile.stars;
  if (typeof profile.totalStars === "number") return profile.totalStars;
  if (typeof profile.starCount === "number") return profile.starCount;
  // Fallback: compute from completed story stars map if stored per book
  if (profile.storyStars && typeof profile.storyStars === "object") {
    return Object.values(profile.storyStars).reduce((sum, n) => sum + (Number(n) || 0), 0);
  }
  return 0;
}

function getAvailableStars(profile) {
  initPetProfile(profile);
  return Math.max(0, getEarnedStars(profile) - profile.spentStars);
}

function renderReadingPet(containerId, profile, onSaveCallback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!profile) {
    container.innerHTML = `<p style="text-align:center; color:#666;">Select a profile above to visit your Pet Sanctuary!</p>`;
    return;
  }

  initPetProfile(profile);
  const available = getAvailableStars(profile);
  const ownedKeys = Object.keys(profile.ownedPets);

  if (ownedKeys.length > 0 && !profile.ownedPets[profile.activePetKey]) {
    profile.activePetKey = ownedKeys[0];
  }

  // Pet Roster / Adoption Strip
  const rosterHtml = Object.entries(PET_CATALOG).map(([key, info]) => {
    const ownedData = profile.ownedPets[key];
    if (ownedData) {
      const stageIdx = Math.min(3, Math.floor(ownedData.xp / XP_PER_STAGE));
      const isActive = profile.activePetKey === key;
      return `
        <button type="button" onclick="selectActivePet('${key}')"
          style="padding:8px 10px; border-radius:12px; border:2px solid ${isActive ? '#3182ce' : '#cbd5e0'};
                 background:${isActive ? '#ebf8ff' : '#fff'}; cursor:pointer; min-width:85px;">
          <div style="font-size:26px;">${info.stages[stageIdx]}</div>
          <div style="font-size:12px; font-weight:bold;">${info.name}</div>
          <div style="font-size:11px; color:#555;">Lv.${stageIdx + 1}</div>
        </button>
      `;
    } else {
      return `
        <button type="button" onclick="adoptPet('${key}')" ${available < ADOPTION_COST ? "disabled" : ""}
          style="padding:8px 10px; border-radius:12px; border:2px dashed #f4a261;
                 background:#fffaf0; cursor:pointer; min-width:85px; opacity:${available < ADOPTION_COST ? 0.55 : 1};">
          <div style="font-size:26px;">🥚</div>
          <div style="font-size:12px; font-weight:bold;">${info.species}</div>
          <div style="font-size:11px; color:#c05621;">Adopt ${ADOPTION_COST}⭐</div>
        </button>
      `;
    }
  }).join("");

  // Active Pet Habitat & Boutique
  let stageHtml = "";
  if (profile.activePetKey && profile.ownedPets[profile.activePetKey]) {
    const key = profile.activePetKey;
    const info = PET_CATALOG[key];
    const pet = profile.ownedPets[key];
    const stageIdx = Math.min(3, Math.floor(pet.xp / XP_PER_STAGE));
    const stageNames = ["Mystery Egg", "Baby", "Junior", "Legendary"];
    const nextEvoXp = (stageIdx + 1) * XP_PER_STAGE;
    const progressPct = stageIdx === 3 ? 100 : Math.min(100, ((pet.xp % XP_PER_STAGE) / XP_PER_STAGE) * 100);

    stageHtml = `
      <div style="position:relative; height:145px; background:#ffffff; border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; margin:12px 0; overflow:hidden; border:1px solid #e2e8f0;">
        <div style="position:absolute; font-size:72px; opacity:0.25;">${pet.bg || ""}</div>
        <div style="font-size:24px; line-height:1; z-index:2;">${pet.hat || ""}</div>
        <div id="pet-avatar" style="font-size:60px; line-height:1.1; z-index:2; transition:transform 0.25s;">
          ${info.stages[stageIdx]}
        </div>
        <div style="font-size:13px; font-weight:bold; color:#2d3748; margin-top:4px; z-index:2;">
          ${info.name} — ${stageNames[stageIdx]}
        </div>
        <div style="width:70%; height:8px; background:#edf2f7; border-radius:4px; margin-top:4px; overflow:hidden; z-index:2;">
          <div style="width:${progressPct}%; height:100%; background:#48bb78; transition:width 0.3s;"></div>
        </div>
        <div style="font-size:11px; color:#718096; margin-top:2px; z-index:2;">
          ${stageIdx < 3 ? `${pet.xp} / ${nextEvoXp} XP to evolve` : "Max Legendary Evolution!"}
        </div>
      </div>

      <div style="display:flex; gap:10px; justify-content:center; margin-bottom:14px;">
        <button type="button" onclick="careForPet('feed')" ${available < CARE_COST ? "disabled" : ""}
          style="padding:10px 16px; border-radius:10px; border:none; background:#48bb78; color:white; font-weight:bold; cursor:pointer; opacity:${available < CARE_COST ? 0.55 : 1};">
          🍎 Feed (${CARE_COST} ⭐)
        </button>
        <button type="button" onclick="careForPet('play')" ${available < CARE_COST ? "disabled" : ""}
          style="padding:10px 16px; border-radius:10px; border:none; background:#4299e1; color:white; font-weight:bold; cursor:pointer; opacity:${available < CARE_COST ? 0.55 : 1};">
          🎾 Play (${CARE_COST} ⭐)
        </button>
      </div>

      <div style="text-align:left; border-top:1px solid #cbd5e0; padding-top:10px;">
        <strong style="font-size:13px;">🛍️ Pet Boutique (For ${info.name}):</strong>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
          ${PET_SHOP.map(item => {
            const owned = profile.unlockedItems.includes(item.id);
            const equipped = pet.hat === item.icon || pet.bg === item.icon;
            return `
              <button type="button" onclick="buyOrEquipItem('${item.id}')" ${!owned && available < item.cost ? "disabled" : ""}
                style="padding:6px 10px; border-radius:8px; border:1px solid ${equipped ? '#3182ce' : '#cbd5e0'}; background:${equipped ? '#ebf8ff' : '#fff'}; cursor:pointer; font-size:12px;">
                ${item.icon} ${item.label} ${owned ? (equipped ? "(On)" : "(Equip)") : `(${item.cost} ⭐)`}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else {
    stageHtml = `
      <div style="padding:20px; background:#fff; border-radius:14px; margin:12px 0; color:#4a5568; font-size:14px;">
        Tap any egg above to adopt your first Reading Pet! Adopt multiple eggs and raise them together or one at a time.
      </div>
    `;
  }

  container.innerHTML = `
    <div style="padding:16px; background:#f0f7ff; border-radius:16px; border:2px solid #90cdf4; text-align:center; margin-top:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span style="font-weight:bold; font-size:16px;">🐾 Redeem Stars: Pet Sanctuary (${ownedKeys.length}/4)</span>
        <span style="background:#fefcbf; padding:4px 12px; border-radius:20px; font-weight:bold; font-size:13px;">
          Available: ⭐ ${available}
        </span>
      </div>
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
        ${rosterHtml}
      </div>
      ${stageHtml}
    </div>
  `;

  window.selectActivePet = (key) => {
    profile.activePetKey = key;
    if (onSaveCallback) onSaveCallback();
    renderReadingPet(containerId, profile, onSaveCallback);
  };

  window.adoptPet = (key) => {
    if (getAvailableStars(profile) < ADOPTION_COST || profile.ownedPets[key]) return;
    profile.spentStars += ADOPTION_COST;
    profile.ownedPets[key] = { xp: 0, hat: "", bg: "" };
    profile.activePetKey = key;
    if (onSaveCallback) onSaveCallback();
    renderReadingPet(containerId, profile, onSaveCallback);
  };

  window.careForPet = () => {
    const key = profile.activePetKey;
    if (!key || !profile.ownedPets[key] || getAvailableStars(profile) < CARE_COST) return;
    profile.spentStars += CARE_COST;
    profile.ownedPets[key].xp += 10;
    if (onSaveCallback) onSaveCallback();
    renderReadingPet(containerId, profile, onSaveCallback);
    const avatar = document.getElementById("pet-avatar");
    if (avatar) {
      avatar.style.transform = "scale(1.25) rotate(8deg)";
      setTimeout(() => { avatar.style.transform = "scale(1) rotate(0deg)"; }, 300);
    }
  };

  window.buyOrEquipItem = (itemId) => {
    const key = profile.activePetKey;
    const item = PET_SHOP.find(i => i.id === itemId);
    if (!key || !item) return;
    const pet = profile.ownedPets[key];
    const owned = profile.unlockedItems.includes(item.id);
    if (!owned) {
      if (getAvailableStars(profile) < item.cost) return;
      profile.spentStars += item.cost;
      profile.unlockedItems.push(item.id);
    }
    if (item.type === "hat") {
      pet.hat = pet.hat === item.icon ? "" : item.icon;
    } else {
      pet.bg = pet.bg === item.icon ? "" : item.icon;
    }
    if (onSaveCallback) onSaveCallback();
    renderReadingPet(containerId, profile, onSaveCallback);
  };
}
