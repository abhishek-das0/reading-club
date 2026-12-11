// pet.js - Multi-Pet Sanctuary integrated with Story Quest profile.books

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
  if (typeof profile.bonusTestStars !== "number") profile.bonusTestStars = 0;
  if (!profile.ownedPets || typeof profile.ownedPets !== "object") profile.ownedPets = {};
  if (!Array.isArray(profile.unlockedItems)) profile.unlockedItems = [];
  if (!profile.activePetKey) profile.activePetKey = null;
  return profile;
}

function getProfileEarnedStars(profile) {
  if (!profile) return 0;
  const bookStars = Object.values(profile.books || {}).reduce(
    (sum, rec) => sum + (rec && rec.stars > 0 ? rec.stars : 0),
    0
  );
  return bookStars + (profile.bonusTestStars || 0);
}

function getProfileAvailableStars(profile) {
  initPetProfile(profile);
  return Math.max(0, getProfileEarnedStars(profile) - profile.spentStars);
}

function renderReadingPet(containerId, profile, onSaveCallback) {
  const container = document.getElementById(containerId);
  if (!container || !profile) return;

  initPetProfile(profile);
  const earned = getProfileEarnedStars(profile);
  const available = getProfileAvailableStars(profile);
  const ownedKeys = Object.keys(profile.ownedPets);

  if (ownedKeys.length > 0 && !profile.ownedPets[profile.activePetKey]) {
    profile.activePetKey = ownedKeys[0];
  }

  // Pet Roster / Egg Adoption Strip
  const rosterHtml = Object.entries(PET_CATALOG).map(([key, info]) => {
    const ownedData = profile.ownedPets[key];
    if (ownedData) {
      const stageIdx = Math.min(3, Math.floor(ownedData.xp / XP_PER_STAGE));
      const isActive = profile.activePetKey === key;
      return `
        <button type="button" onclick="selectActivePet('${key}')"
          style="padding:8px 10px; border-radius:12px; border:2px solid ${isActive ? '#4f46e5' : '#cbd5e1'};
                 background:${isActive ? '#eef2ff' : '#ffffff'}; cursor:pointer; min-width:82px;">
          <div style="font-size:24px;">${info.stages[stageIdx]}</div>
          <div style="font-size:12px; font-weight:800; color:#1e293b;">${info.name}</div>
          <div style="font-size:11px; color:#64748b;">Lv.${stageIdx + 1}</div>
        </button>
      `;
    } else {
      return `
        <button type="button" onclick="adoptPet('${key}')" ${available < ADOPTION_COST ? "disabled" : ""}
          style="padding:8px 10px; border-radius:12px; border:2px dashed #f59e0b;
                 background:#fffbeb; cursor:pointer; min-width:82px; opacity:${available < ADOPTION_COST ? 0.5 : 1};">
          <div style="font-size:24px;">🥚</div>
          <div style="font-size:12px; font-weight:800; color:#1e293b;">${info.species}</div>
          <div style="font-size:11px; font-weight:700; color:#b45309;">Adopt ${ADOPTION_COST}⭐</div>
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
      <div style="position:relative; height:142px; background:#ffffff; border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; margin:12px 0; overflow:hidden; border:1.5px solid #e2e8f0;">
        <div style="position:absolute; font-size:70px; opacity:0.25;">${pet.bg || ""}</div>
        <div style="font-size:22px; line-height:1; z-index:2;">${pet.hat || ""}</div>
        <div id="pet-avatar" style="font-size:56px; line-height:1.1; z-index:2; transition:transform 0.25s;">
          ${info.stages[stageIdx]}
        </div>
        <div style="font-size:13px; font-weight:800; color:#1e1b4b; margin-top:4px; z-index:2;">
          ${info.name} — ${stageNames[stageIdx]}
        </div>
        <div style="width:72%; height:8px; background:#e2e8f0; border-radius:999px; margin-top:4px; overflow:hidden; z-index:2;">
          <div style="width:${progressPct}%; height:100%; background:#16a34a; transition:width 0.3s;"></div>
        </div>
        <div style="font-size:11px; color:#64748b; margin-top:2px; z-index:2;">
          ${stageIdx < 3 ? `${pet.xp} / ${nextEvoXp} XP to evolve` : "Max Legendary Evolution!"}
        </div>
      </div>

      <div style="display:flex; gap:10px; justify-content:center; margin-bottom:14px;">
        <button type="button" onclick="careForPet('feed')" ${available < CARE_COST ? "disabled" : ""}
          style="padding:9px 15px; border-radius:10px; border:none; background:#16a34a; color:#fff; font-weight:700; cursor:pointer; opacity:${available < CARE_COST ? 0.5 : 1};">
          🍎 Feed (${CARE_COST} ⭐)
        </button>
        <button type="button" onclick="careForPet('play')" ${available < CARE_COST ? "disabled" : ""}
          style="padding:9px 15px; border-radius:10px; border:none; background:#4f46e5; color:#fff; font-weight:700; cursor:pointer; opacity:${available < CARE_COST ? 0.5 : 1};">
          🎾 Play (${CARE_COST} ⭐)
        </button>
      </div>

      <div style="text-align:left; border-top:1px solid #cbd5e1; padding-top:10px;">
        <strong style="font-size:13px; color:#1e1b4b;">🛍️ Pet Boutique (For ${info.name}):</strong>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
          ${PET_SHOP.map(item => {
            const owned = profile.unlockedItems.includes(item.id);
            const equipped = pet.hat === item.icon || pet.bg === item.icon;
            return `
              <button type="button" onclick="buyOrEquipItem('${item.id}')" ${!owned && available < item.cost ? "disabled" : ""}
                style="padding:6px 9px; border-radius:8px; border:1.5px solid ${equipped ? '#4f46e5' : '#cbd5e1'}; background:${equipped ? '#eef2ff' : '#ffffff'}; cursor:pointer; font-size:12px; font-weight:600; opacity:${!owned && available < item.cost ? 0.5 : 1};">
                ${item.icon} ${item.label} ${owned ? (equipped ? "(On)" : "(Equip)") : `(${item.cost} ⭐)`}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else {
    stageHtml = `
      <div style="padding:16px; background:#ffffff; border-radius:12px; margin:10px 0 4px; color:#475569; font-size:13px; border:1px solid #e2e8f0;">
        Tap an egg above to adopt a Reading Pet for <strong>${profile.name}</strong>! You can adopt multiple eggs and raise them together or one at a time.
      </div>
    `;
  }

  container.innerHTML = `
    <div style="padding:14px; background:#f8fafc; border-radius:16px; border:2px solid #c7d2fe; text-align:center;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
        <span style="font-weight:800; font-size:15px; color:#1e1b4b;">🐾 ${profile.name}'s Pet Sanctuary (${ownedKeys.length}/4)</span>
        <span style="background:#fef3c7; color:#92400e; padding:4px 11px; border-radius:999px; font-weight:800; font-size:12px;">
          🪙 ${available} Spendable (of ${earned} ⭐)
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
    if (getProfileAvailableStars(profile) < ADOPTION_COST || profile.ownedPets[key]) return;
    profile.spentStars += ADOPTION_COST;
    profile.ownedPets[key] = { xp: 0, hat: "", bg: "" };
    profile.activePetKey = key;
    if (onSaveCallback) onSaveCallback();
    renderReadingPet(containerId, profile, onSaveCallback);
  };

  window.careForPet = () => {
    const key = profile.activePetKey;
    if (!key || !profile.ownedPets[key] || getProfileAvailableStars(profile) < CARE_COST) return;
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
      if (getProfileAvailableStars(profile) < item.cost) return;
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
