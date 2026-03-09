const SUPABASE_URL = "https://fxwxfzjrhidxetngzagc.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ4d3hmempyaGlkeGV0bmd6YWdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwNTQzNTcsImV4cCI6MjA4ODYzMDM1N30.8MJXmXtiiGj4-wNUY-tPZ6K8LQkWcM8S0gJGdF5PScc";

const leaderboard = document.getElementById("leaderboard");
const search = document.getElementById("search");

let playersData = [];

async function fetchPlayers() {
  const res = await fetch(`${SUPABASE_URL}?select=*`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    }
  });
  const data = await res.json();
  playersData = data.sort((a,b)=>new Date(b.date) - new Date(a.date));
  renderLeaderboard();
}

function renderLeaderboard() {
  const filter = search.value.toLowerCase();
  leaderboard.innerHTML = "";
  
  let rank = 1;
  playersData.forEach(p => {
    if (!p.discord_username.toLowerCase().includes(filter)) return;

    const row = document.createElement("div");
    row.classList.add("player-row");
    
    row.innerHTML = `
      <div class="rank">${rank++}</div>
      <img class="avatar" src="https://cdn.discordapp.com/avatars/${p.discord_id}/128.png" alt="avatar">
      <div class="info">
        <div class="username">${p.discord_username} <span class="region">NA</span></div>
      </div>
      <div class="tiers">
        <div class="tier tier-${p.tier_earned}">${p.tier_earned}</div>
      </div>
    `;

    leaderboard.appendChild(row);
  });
}

search.addEventListener("input", renderLeaderboard);

fetchPlayers();
setInterval(fetchPlayers, 5000);