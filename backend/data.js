const fs = require('fs');
const path = require('path');

const readJson = (file) =>
  JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'));

const rawMatches = readJson('football.matches.json');
const rawTeams = readJson('football.teams.json');
const rawStadiums = readJson('football.stadiums.json');

const teams = rawTeams.map((team) => ({
  id: team.id,
  name: team.name_en,
  fifaCode: team.fifa_code,
  flag: team.flag,
  group: team.groups
}));

const stadiums = rawStadiums.map((stadium) => ({
  id: stadium.id,
  name: stadium.name_en,
  fifaName: stadium.fifa_name,
  city: stadium.city_en,
  country: stadium.country_en,
  capacity: stadium.capacity
}));

const matches = rawMatches.map((match) => {
  const home = teams.find((team) => team.id === match.home_team_id);
  const away = teams.find((team) => team.id === match.away_team_id);
  const stadium = stadiums.find((item) => item.id === match.stadium_id);

  return {
    id: match.id,
    group: match.group,
    matchday: match.matchday,
    type: match.type,
    date: match.local_date,
    stadium: stadium?.name || 'A definir',
    city: stadium?.city || '',
    home: home?.name || 'A definir',
    away: away?.name || 'A definir',
    homeFlag: home?.flag || '',
    awayFlag: away?.flag || '',
    homeScore: match.home_score,
    awayScore: match.away_score,
    finished: String(match.finished).toLowerCase() === 'true',
    timeElapsed: match.time_elapsed
  };
});

module.exports = { matches, teams, stadiums };
