import "./App.css";

type Team = {
  name: string;
  wins: number;
  losses: number;
  runs: number;
  homeRuns: number;
  hits: number;
  average: string;
  ops: string;
};

const teams: Team[] = [

   { name: "Milwaukee Brewers", wins: 103, losses:59, runs: 832, hits: 1422, homeRuns: 154, average: ".258", ops: ".744" },

  { name: "Philadelphia Phillies", wins: 88, losses: 74, runs: 713, hits: 1301, homeRuns: 182, average: ".240", ops: ".707" },

  { name: "Toronto Blue Jays", wins: 79, losses: 83, runs: 648, hits: 1346, homeRuns: 152, average: ".247", ops: ".691" },

  { name: "New York Yankees", wins: 93, losses: 68, runs: 739, hits: 1250, homeRuns: 223, average: ".235", ops: ".720" },

  { name: "Los Angeles Dodgers", wins: 100, losses: 62, runs: 801, hits: 1399, homeRuns: 204, average: ".257", ops: ".762" },

  { name: "Chicago Cubs", wins: 89, losses: 73, runs: 850, hits: 1398, homeRuns: 220, average: ".251", ops: ".767" },

  { name: "Seattle Mariners", wins: 76, losses: 86, runs: 664, hits: 1253, homeRuns: 181, average: ".233", ops: ".693" },

  { name: "San Diego Padres", wins: 91, losses: 71, runs: 722, hits: 1314, homeRuns: 183, average: ".244", ops: ".718" },

  { name: "Boston Red Sox", wins: 87, losses: 75, runs: 689, hits: 1327, homeRuns: 163, average: ".245", ops: ".717" },

  { name: "Cleveland Guardians", wins: 85, losses: 77, runs: 678, hits: 1291, homeRuns: 162, average: ".239", ops: ".696" },

  { name: "Detroit Tigers", wins: 76, losses: 86, runs: 723, hits: 1315, homeRuns: 181, average: ".241", ops: ".720" },

  { name: "Houston Astros", wins: 81, losses: 81, runs: 734, hits: 1320, homeRuns: 226, average: ".242", ops: ".732" },

  { name: "New York Mets", wins: 74, losses: 88, runs: 699, hits: 1307, homeRuns: 204, average: ".239", ops: ".711" },

  { name: "Cincinnati Reds", wins: 75, losses: 87, runs: 666, hits: 1231, homeRuns: 213, average: ".229", ops: ".699" },

  { name: "Kansas City Royals", wins: 69, losses: 93, runs: 690, hits: 1346, homeRuns: 170, average: ".248", ops: ".719" },

  { name: "Texas Rangers", wins: 80, losses: 82, runs: 673, hits: 1296, homeRuns: 183, average: ".242", ops: ".713" },

  { name: "San Francisco Giants", wins: 65, losses: 97, runs: 669, hits: 1341, homeRuns: 178, average: ".245", ops: ".706" },

  { name: "Arizona Diamondbacks", wins: 86, losses: 76, runs: 739, hits: 1341, homeRuns: 166, average: ".246", ops: ".720" },

  { name: "Miami Marlins", wins: 80, losses: 82, runs: 715, hits: 1347, homeRuns: 168, average: ".249", ops: ".726" },

  { name: "St. Louis Cardinals", wins: 77, losses: 85, runs: 720, hits: 1306, homeRuns: 167, average: ".239", ops: ".691" },

  { name: "Tampa Bay Rays", wins: 98, losses: 64, runs: 736, hits: 1405, homeRuns: 169, average: ".258", ops: ".728" },

  { name: "Atlanta Braves", wins: 94, losses: 68, runs: 742, hits: 1348, homeRuns: 204, average: ".246", ops: ".718" },

  { name: "Athletics", wins: 64, losses: 98, runs: 699, hits: 1345, homeRuns: 194, average: ".245", ops: ".719" },

  { name: "Baltimore Orioles", wins: 79, losses: 82, runs: 718, hits: 1256, homeRuns: 199, average: ".234", ops: ".710" },

  { name: "Los Angeles Angels", wins: 62, losses: 100, runs: 655, hits: 1266, homeRuns: 154, average: ".234", ops: ".679" },

  { name: "Pittsburgh Pirates", wins: 82, losses: 80, runs: 767, hits: 1404, homeRuns: 186, average: ".253", ops: ".734" },

  { name: "Minnesota Twins", wins: 77, losses: 85, runs: 739, hits: 1337, homeRuns: 187, average: ".245", ops: ".720" },

  { name: "Washington Nationals", wins: 77, losses: 85, runs: 821, hits: 1355, homeRuns: 210, average: ".246", ops: ".744" },

  { name: "Chicago White Sox", wins: 84, losses: 78, runs: 776, hits: 1282, homeRuns: 211, average: ".236", ops: ".726" },

  { name: "Colorado Rockies", wins: 58, losses: 104, runs: 752, hits: 1399, homeRuns: 180, average: ".254", ops: ".739" },

];



function App() {

  return (

    <div className="dashboard">

      <header className="header">

        <div>

          <h1>DiamondStats</h1>

          <p>2026 MLB Season Analytics</p>

        </div>

        <span className="season-badge">2026 SEASON</span>

      </header>

      <section className="welcome">

        <h2>Major League Baseball</h2>

        <p>Explore team performance from the 2026 regular season.</p>

      </section>

      <section className="cards">

        <div className="card">

          <h3>MLB Teams</h3>

          <strong>30</strong>

        </div>

        <div className="card">

          <h3>Games Per Team</h3>

          <strong>162</strong>

        </div>

        <div className="card">

          <h3>Season</h3>

          <strong>2026</strong>

        </div>

      </section>

      <section className="stats-section">

        <h2>2026 MLB Team Standings & Batting</h2>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Team</th>

                <th>W</th>

                <th>L</th>

                <th>Win %</th>

                <th>Runs</th>

                <th>Hits</th>

                <th>HR</th>

                <th>AVG</th>

                <th>OPS</th>

              </tr>

            </thead>

            <tbody>

              {teams.map((team) => (

                <tr key={team.name}>

                  <td>{team.name}</td>

                  <td>{team.wins}</td>

                  <td>{team.losses}</td>

                  <td>{(team.wins / 162).toFixed(3)}</td>

                  <td>{team.runs || "-"}</td>

                  <td>{team.hits || "-"}</td>

                  <td>{team.homeRuns || "-"}</td>

                  <td>{team.average}</td>

                  <td>{team.ops}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      <footer>

        <p>DiamondStats | MLB Statistics Website | 2026 Season</p>

      </footer>

    </div>

  );

}

export default App;

