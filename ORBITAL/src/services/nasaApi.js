const API_KEY = import.meta.env.VITE_NASA_API_KEY || "DEMO_KEY";
const NASA_BASE = "https://api.nasa.gov";

async function fetchNASA(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`NASA API Error: ${response.status}`);
  }

  return response.json();
}

// Astronomy Picture of the Day
export async function getAPOD() {
  const response = await fetch(
    `https://science.nasa.gov/wp-json/wp/v2/apod-basic`
  );

  if (!response.ok) {
    throw new Error(`APOD API Error: ${response.status}`);
  }

  const data = await response.json();

  return {
    title: data.title?.rendered || data.title || "Astronomy Picture of the Day",
    explanation: data.excerpt?.rendered || data.explanation || "",
    url: data.hdurl || data.url || data.image || "",
    hdurl: data.hdurl || data.image || "",
    date: data.date || data.date_gmt || "",
    media_type: "image",
  };
}

// Near Earth Asteroids
export async function getAsteroids() {
  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + 6);

  const format = (date) => date.toISOString().split("T")[0];

  return fetchNASA(
    `${NASA_BASE}/neo/rest/v1/feed?start_date=${format(today)}&end_date=${format(endDate)}&api_key=${API_KEY}`
  );
}

// Earth imagery
// EPIC API is archived. Use NASA GIBS imagery instead.
export async function getEarthImages() {
  const today = new Date();
  const date = today.toISOString().split("T")[0];

  return {
    images: [
      {
        id: "earth-gibs",
        title: "Earth Satellite Imagery",
        image: `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=MODIS_Terra_CorrectedReflectance_TrueColor&FORMAT=image/jpeg&CRS=EPSG:4326&BBOX=-90,-180,90,180&WIDTH=1200&HEIGHT=600&TIME=${date}`,
        date,
      },
    ],
  };
}

// Solar flares
export async function getSolarFlares() {
  const end = new Date();
  const start = new Date();

  start.setDate(end.getDate() - 7);

  const format = (date) => date.toISOString().split("T")[0];

  return fetchNASA(
    `${NASA_BASE}/DONKI/FLR?startDate=${format(start)}&endDate=${format(end)}&api_key=${API_KEY}`
  );
}

// NASA Image Library search
export async function searchNASAImages(query = "space") {
  const url =
    `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`;

  return fetchNASA(url);
}