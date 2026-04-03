export const fetchLiveBatteryData = async () => {
  try {
    const res = await fetch("https://5a0tpixkb3.execute-api.us-east-1.amazonaws.com/data");

    console.log("API STATUS:", res.status);

    if (!res.ok) throw new Error("API error");

    const data = await res.json();
    console.log("LIVE DATA:", data);

    return data;

  } catch (error) {
    console.error("API ERROR:", error);
    return null;
  }
};