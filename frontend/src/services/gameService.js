export async function playGame(city, userId) {
  try {
    const response = await fetch(
      `http://localhost:8080/game/play?city=${city}&userId=${userId}`,
      {
        method: "POST"
      }
    );

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error en playGame:", err);
    return null;
  }
}
