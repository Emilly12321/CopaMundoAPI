const express = require('express');
const cors = require('cors');
const { matches, teams, stadiums } = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    projeto: 'Copa do Mundo 2026 - API didatica',
    totais: { jogos: matches.length, selecoes: teams.length, estadios: stadiums.length },
    rotas: [
      '/api/matches', '/api/matches/finished', '/api/matches/:id',
      '/api/matches/group/:group', '/api/matches/team/:team',
      '/api/matches/stadium/:stadium', '/api/groups', '/api/teams', '/api/stadiums'
    ]
  });
});

// Rotas especificas aparecem antes de /api/matches/:id.
app.get('/api/matches', (req, res) => res.json(matches));
app.get('/api/matches/finished', (req, res) => res.json(matches.filter((match) => match.finished)));
app.get('/api/matches/group/:group', (req, res) => {
  const group = req.params.group.toUpperCase();
  res.json(matches.filter((match) => String(match.group).toUpperCase() === group));
});
app.get('/api/matches/team/:team', (req, res) => {
  const search = req.params.team.toLowerCase();
  res.json(matches.filter((match) =>
    match.home.toLowerCase().includes(search) || match.away.toLowerCase().includes(search)
  ));
});
app.get('/api/matches/stadium/:stadium', (req, res) => {
  const search = req.params.stadium.toLowerCase();
  res.json(matches.filter((match) => match.stadium.toLowerCase().includes(search)));
});
app.get('/api/matches/:id', (req, res) => {
  const match = matches.find((item) => item.id === req.params.id);
  if (!match) return res.status(404).json({ erro: 'Jogo nao encontrado' });
  res.json(match);
});
app.get('/api/groups', (req, res) => {
  res.json([...new Set(matches.map((match) => match.group))]);
});
app.get('/api/teams', (req, res) => res.json(teams));
app.get('/api/stadiums', (req, res) => res.json(stadiums));

app.use((req, res) => res.status(404).json({ erro: 'Rota nao encontrada' }));

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`${matches.length} jogos | ${teams.length} times | ${stadiums.length} estadios`);
});
