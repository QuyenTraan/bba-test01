function createCharacters() {
  const characters = [
    { name: "Mario", level: 10, health: 400 },
    { name: "Luigi", level: 8, health: 300 },
    { name: "Peach", level: 12, health: 500 },
  ];

  const charactersPowerUp = [];
  const possibleWinners = [];

  for (let i = 0; i < characters.length; i++) {
    const character = {
      name: characters[i].name.toUpperCase(),
      level: characters[i].level * 2,
      health: characters[i].health * 3,
    };

    charactersPowerUp.push(character);

    if (character.health > 1000) {
      possibleWinners.push(character);
    }
  }


  console.log("Characters Power Up:", charactersPowerUp);
  console.log("Possible Winners:", possibleWinners);
}

createCharacters();
/// bài 2

function printLeaderboard(players) {
  players.sort(function (a, b) {
    return b.score - a.score;
  });

  for (let i = 0; i < players.length; i++) {
    let rank = "";

    if (i === 0) {
      rank = "Top 1";
    } else if (i === 1) {
      rank = "Top 2";
    } else if (i === 2) {
      rank = "Top 3";
    } else {
      rank = "Top " + (i + 1);
    }

    console.log(
      rank + ": " +
      players[i].name + " - " +
      players[i].score
    );
  }
}

const players = [
  { name: "Mario", score: 1000 },
  { name: "Luigi", score: 900 },
  { name: "Peach", score: 850 },
  { name: "Yoshi", score: 800 },
  { name: "Phong", score: 500 }
];

printLeaderboard(players);