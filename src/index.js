var teams = [
  {
    group: "Gr.1",
    members: ["Adela, Nicoale, Viorel"],
    name: "Demo",
    url: "url.com/gr1"
  },

  {
    group: "Gr2",
    members: ["Darius, Nicoale, Flaviu"],
    name: "Demo",
    url: "url.com/gr2"
  }
];

function createTable() {
  const tableTpl = `
  <table border="1">
      <thead>
        <tr>
          <th>Group</th>
          <th>Members</th>
          <th>Project Name</th>
          <th>Project URL</th>
        </tr>
      </thead>
            <tbody>

            </tbody>
    </table>
    `;

  window.tableTpl = tableTpl;
  document.body.innerHTML = tableTpl;
}

function inputData() {
  const r = teams.map(team => {
    const row = `
        <tr>
          <td>${team.group}</td>
          <td>${team.members}</td>
          <td>${team.name}</td>
          <td>${team.url}</td>
        </tr>
    `;

    return row;
  });

  document.querySelector("tbody").innerHTML = r.join("");
}

createTable();
inputData();
