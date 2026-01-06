const API_URL = "http://localhost:3001";

export const fetchHackathons = async () => {
  try {
    const response = await fetch(`${API_URL}/hackathons`);
    if (!response.ok) throw new Error("Błąd pobierania danych");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const sendNewsletterEmail = async (email) => {
  try {
    const response = await fetch(`${API_URL}/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { error: "Błąd połączenia" };
  }
};
