module.exports = (req, res) => {
  const now = new Date();
  function addMinutes(min){
    const d = new Date(now);
    d.setMinutes(d.getMinutes() + min);
    return d.toISOString();
  }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({
    source: 'API local estável',
    notice: 'Base estável para Vercel. Janela padrão: próximas 3 horas.',
    games: [
      { league:'ESPANHA: TERCERA RFEF - GRUPO 13', home:'Molinense', away:'UCAM Murcia B', time:addMinutes(90), leagueType:'small', oddHome:2.70, oddAway:2.49, gfHome:40, gaHome:29, gfAway:44, gaAway:30 },
      { league:'ESPANHA: TERCERA RFEF - GRUPO 11', home:'Son Cladera', away:'Collerense', time:addMinutes(140), leagueType:'small', oddHome:2.64, oddAway:2.58, gfHome:34, gaHome:50, gfAway:33, gaAway:55 },
      { league:'ARGENTINA: REGIONAL', home:'Time A', away:'Time B', time:addMinutes(120), leagueType:'small', oddHome:3.25, oddAway:2.95, gfHome:39, gaHome:31, gfAway:41, gaAway:29 },
      { league:'FRANÇA: LIGUE 1', home:'PSG', away:'Toulouse', time:addMinutes(60), leagueType:'big', oddHome:1.30, oddAway:8.00, gfHome:70, gaHome:18, gfAway:28, gaAway:37 },
      { league:'ALEMANHA: OBERLIGA', home:'Team A', away:'Team B', time:addMinutes(175), leagueType:'small', oddHome:2.88, oddAway:2.92, gfHome:38, gaHome:33, gfAway:37, gaAway:35 }
    ]
  });
};
