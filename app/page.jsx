"use client";
import { useState } from "react";

const propertyCoords = {
  "Mondello": { lat: 38.2017, lng: 13.3275 },
  "Palermo Centro": { lat: 38.1157, lng: 13.3615 },
  "Cefalù": { lat: 38.0357, lng: 14.0159 },
  "Catania": { lat: 37.5079, lng: 15.0830 },
  "Giardini Naxos": { lat: 37.8401, lng: 15.2775 },
  "Stazzo Acireale": { lat: 37.6521, lng: 15.1941 },
  "Riposto": { lat: 37.7317, lng: 15.2045 },
  "Campofelice": { lat: 37.9904, lng: 13.8865 },
  "Mascali": { lat: 37.7607, lng: 15.2162 },
};

const properties = [
  { id: 1, name: "Apartament Mondello Beach Terrace", zone: "Palermo", location: "Mondello, Palermo", price: 650, rating: 4.8, reviews: 127, beds: "1 dormitor + canapea extensibilă", guests: 4, sqm: 65, beach: "350m — plaja Mondello (nisip fin)", market: "Supermarket la 200m", pharmacy: "Farmacie la 150m", transport: "Autobuz spre Palermo la 50m (15 min)", airport: "Aeroport Palermo — 25 min", highlights: ["Lift", "AC", "Wi-Fi", "Mașină de spălat", "Terasă cu vedere la golf"], familyFriendly: "Plajă cu nisip fin, ideală pt copii mici. Zonă liniștită, magazine la parter.", reviewQuote: "Perfect pentru familia noastră! Plaja e la 3 minute, zonă foarte sigură.", link: "https://www.airbnb.com/s/Mondello--Palermo/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJnwnSr8npGRMR4MFCcmesA2w", coordKey: "Mondello" },
  { id: 2, name: "Casa Siciliana — Baglio Mondello", zone: "Palermo", location: "Mondello, Palermo", price: 580, rating: 4.7, reviews: 89, beds: "2 dormitoare", guests: 4, sqm: 80, beach: "800m — plaja Mondello", market: "Magazine la 300m", pharmacy: "Farmacie la 500m", transport: "Stație autobuz la 50m", airport: "Aeroport Palermo — 20 min", highlights: ["Parking gratuit", "Terasă mare", "Duș exterior", "Smart TV", "Pet-friendly"], familyFriendly: "Casă tradițională din 1900, curte liniștită. 2 dormitoare, 2 băi.", reviewQuote: "Atmosferă autentică, gazde minunate. Copiii s-au simțit ca acasă.", link: "https://www.airbnb.com/s/Mondello--Palermo/homes?checkin=2026-05-15&checkout=2026-06-15&adults=2&children=1&place_id=ChIJnwnSr8npGRMR4MFCcmesA2w", coordKey: "Mondello" },
  { id: 3, name: "Apartament Panoramic Mondello Gulf", zone: "Palermo", location: "Mondello, Palermo", price: 700, rating: 4.9, reviews: 156, beds: "1 dormitor + 2 paturi single", guests: 5, sqm: 90, beach: "600m — plajă", market: "Supermarket la 400m", pharmacy: "Farmacie la 350m", transport: "Autobuz + shuttle gratuit vara", airport: "Aeroport Palermo — 25 min", highlights: ["Vedere panoramică", "Lift (et. 3)", "Bucătărie completă", "AC", "Wi-Fi"], familyFriendly: "Vedere superbă din terasă. Restaurante, brutării, bănci — totul la picioare.", reviewQuote: "Priveliștea de pe terasă e magică! Am stat o lună și nu am vrut să plecăm.", link: "https://www.airbnb.com/s/Mondello--Palermo/homes?checkin=2026-06-01&checkout=2026-07-01&adults=2&children=1&place_id=ChIJnwnSr8npGRMR4MFCcmesA2w", coordKey: "Mondello" },
  { id: 4, name: "REALE ORLEANS — Centru Palermo", zone: "Palermo", location: "Centru istoric, Palermo", price: 600, rating: 4.6, reviews: 74, beds: "2 dormitoare", guests: 4, sqm: 75, beach: "Mondello la 20 min cu bus", market: "Piață Ballarò la 200m", pharmacy: "Farmacie la 100m", transport: "Gara Centrală la 800m, autobuz la 100m", airport: "Aeroport Palermo — 30 min", highlights: ["Terasă cu vedere", "Balcon", "Bucătărie completă", "Parking", "Wi-Fi"], familyFriendly: "Centru, acces pietonal la Catedrală și piețe tradiționale. Ideal pt plimbări.", reviewQuote: "Apartament spațios în centrul Palermo. Piețele alimentare sunt fantastice!", link: "https://www.airbnb.com/s/Palermo--Italy/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJM1yCGMGOGRMRs3mFLBoKJWQ", coordKey: "Palermo Centro" },
  { id: 5, name: "Quattro Canti Charming Flat", zone: "Palermo", location: "Centru istoric, Palermo", price: 750, rating: 4.9, reviews: 203, beds: "2 dormitoare", guests: 4, sqm: 85, beach: "Mondello la 25 min cu bus", market: "Supermarket la 150m", pharmacy: "Farmacie la 200m", transport: "Toate liniile de bus la 100m", airport: "Aeroport Palermo — 35 min", highlights: ["Jacuzzi", "AC", "Wi-Fi rapid", "Mașină de spălat", "Lângă Teatro Massimo"], familyFriendly: "Stradă pietonală, aproape de restaurante. Foarte bine echipat pt sejururi lungi.", reviewQuote: "Top 1% pe Airbnb! Locație perfectă, apartament impecabil.", link: "https://www.airbnb.com/s/Palermo--Italy/homes?checkin=2026-06-01&checkout=2026-07-01&adults=2&children=1&place_id=ChIJM1yCGMGOGRMRs3mFLBoKJWQ", coordKey: "Palermo Centro" },
  { id: 6, name: "Casa Roberto — Centru Cefalù", zone: "Cefalù", location: "Cefalù", price: 680, rating: 4.8, reviews: 112, beds: "1 dormitor + canapea", guests: 5, sqm: 42, beach: "2 min pe jos — plaja Cefalù (nisip)", market: "Magazine la 100m", pharmacy: "Farmacie la 200m", transport: "Gara Cefalù la 6 min (tren spre Palermo)", airport: "Aeroport Palermo — 1h / 1.5h tren", highlights: ["Renovat recent", "Balcon", "Wi-Fi", "AC", "Bucătărie completă"], familyFriendly: "Plajă cu nisip la 2 min! Tren direct spre Palermo. Oraș mic, sigur.", reviewQuote: "Locație de vis. Plaja e fantastică pentru copii — apă lină, nisip fin.", link: "https://www.airbnb.com/s/Cefalu--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJh0rGQkM7FxMRoBi2GtOlQEo", coordKey: "Cefalù" },
  { id: 7, name: "Sicilia Bedda House — Cefalù", zone: "Cefalù", location: "Cefalù", price: 620, rating: 4.7, reviews: 88, beds: "1 dormitor + canapea", guests: 4, sqm: 50, beach: "250m — plajă", market: "Supermarket la 200m", pharmacy: "Farmacie la 300m", transport: "Gara la 10 min pe jos", airport: "Aeroport Palermo — 1h", highlights: ["2 balcoane (munte + mare)", "AC", "Frigider + congelator", "Microunde"], familyFriendly: "Vedere la munte și mare. Bagaje depozitate gratuit.", reviewQuote: "Perfectă pentru vacanță relaxantă cu cei mici. Plaja e superbă!", link: "https://www.airbnb.com/s/Cefalu--Sicily/homes?checkin=2026-05-15&checkout=2026-06-15&adults=2&children=1&place_id=ChIJh0rGQkM7FxMRoBi2GtOlQEo", coordKey: "Cefalù" },
  { id: 8, name: "Residence cu Piscină — Cefalù", zone: "Cefalù", location: "2km de centrul Cefalù", price: 750, rating: 4.6, reviews: 67, beds: "2 dormitoare", guests: 4, sqm: 70, beach: "1km — plajă (mașină/bus)", market: "Supermarket la 500m", pharmacy: "Farmacie la 1km", transport: "Bus spre centru", airport: "Aeroport Palermo — 55 min", highlights: ["Piscină", "Loc de joacă", "Parking privat", "Grădină", "AC"], familyFriendly: "Complex cu piscină și loc de joacă — ideal pt familii! Grădină verde.", reviewQuote: "Copiii au adorat piscina! Complex liniștit, perfect pentru sejur lung.", link: "https://www.airbnb.com/s/Cefalu--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJh0rGQkM7FxMRoBi2GtOlQEo", coordKey: "Cefalù" },
  { id: 9, name: "Donna Rosa Apartment — Cefalù", zone: "Cefalù", location: "Cefalù", price: 600, rating: 4.8, reviews: 95, beds: "1 dormitor", guests: 3, sqm: 45, beach: "10 min pe jos — plajă", market: "Magazine la 150m", pharmacy: "Farmacie la 250m", transport: "Gara Cefalù la 8 min", airport: "Aeroport Palermo — 1h", highlights: ["Balcon panoramic", "Bucătărie modernă", "Wi-Fi rapid", "AC", "Transfer la cerere"], familyFriendly: "Renovat recent, gazde prietenoase. Organizează excursii la cerere.", reviewQuote: "Vedere incredibilă! Gazdele ne-au ajutat cu tot ce am avut nevoie.", link: "https://www.airbnb.com/s/Cefalu--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJh0rGQkM7FxMRoBi2GtOlQEo", coordKey: "Cefalù" },
  { id: 10, name: "Casa D'aria — Centru Catania", zone: "Catania", location: "Centru, Catania", price: 550, rating: 4.7, reviews: 134, beds: "1 dormitor", guests: 3, sqm: 55, beach: "Plajă la 10 min cu mașina", market: "Supermarket la 200m", pharmacy: "Farmacie la 150m", transport: "Metrou la 900m, bus la 50m", airport: "Aeroport Catania — 15 min", highlights: ["Piscină", "Spa", "Grădină", "Terasă comună", "AC + Wi-Fi"], familyFriendly: "Complex cu facilități premium la preț mic. Acces ușor la metrou.", reviewQuote: "Raport calitate-preț excelent! Locație centrală, curățenie impecabilă.", link: "https://www.airbnb.com/s/Catania--Italy/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJtSUVdt3iExMR8DzIUWGH_lg", coordKey: "Catania" },
  { id: 11, name: "I 3 Principi Al Mulino — Catania", zone: "Catania", location: "Centru, Catania", price: 600, rating: 4.6, reviews: 78, beds: "2 dormitoare", guests: 4, sqm: 80, beach: "Lido Arcobaleno la 2.6km", market: "Supermarket la 300m", pharmacy: "Farmacie la 200m", transport: "8 min de Piazza Duomo, bus/metrou", airport: "Aeroport Catania — 5km (shuttle)", highlights: ["Terasă cu vedere", "2 băi", "Bucătărie + cafetieră", "Parking", "Packed lunches"], familyFriendly: "Shuttle aeroport inclus. Pregătesc prânzuri la pachet!", reviewQuote: "Gazdele sunt excepționale! Ne-au pregătit mâncare și sfaturi locale.", link: "https://www.airbnb.com/s/Catania--Italy/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJtSUVdt3iExMR8DzIUWGH_lg", coordKey: "Catania" },
  { id: 12, name: "La Casa di Ambra — Catania Veche", zone: "Catania", location: "Centru istoric, Catania", price: 500, rating: 4.8, reviews: 162, beds: "1 dormitor", guests: 3, sqm: 50, beach: "Plajă la 15 min cu bus", market: "Piață deschisă la 200m", pharmacy: "Farmacie la 100m", transport: "Bus la 50m, taxi ușor", airport: "Aeroport Catania — 10 min", highlights: ["Centru vechi", "Wi-Fi", "AC", "Mașină de spălat", "Piață alimentară aproape"], familyFriendly: "Cel mai bun preț Catania! Piața alimentară e fantastică. Plimbări pe jos.", reviewQuote: "Gazdele ne-au luat de la aeroport și ne-au dat hartă cu locurile importante!", link: "https://www.airbnb.com/s/Catania--Italy/homes?checkin=2026-06-01&checkout=2026-07-01&adults=2&children=1&place_id=ChIJtSUVdt3iExMR8DzIUWGH_lg", coordKey: "Catania" },
  { id: 13, name: "Casa Melina — Giardini Naxos", zone: "Giardini Naxos", location: "Giardini Naxos", price: 580, rating: 4.7, reviews: 93, beds: "1 dormitor + canapea", guests: 4, sqm: 55, beach: "3 min pe jos — plajă", market: "Supermarket la 200m", pharmacy: "Farmacie la 300m", transport: "Bus + parcare gratuită", airport: "Aeroport Catania — 50 min", highlights: ["Renovat recent", "Bucătărie completă", "Wi-Fi", "AC", "Parc arheologic aproape"], familyFriendly: "Între mare și Taormina. Plajă la 3 min, magazine foarte aproape.", reviewQuote: "Locație perfectă! Plaja e ideală pentru copii — apă caldă și lină.", link: "https://www.airbnb.com/s/Giardini-Naxos--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJb1BNYuMRFBMRsLqm7VWLR1A", coordKey: "Giardini Naxos" },
  { id: 14, name: "Seafront Apartment — Giardini Naxos", zone: "Giardini Naxos", location: "Giardini Naxos", price: 700, rating: 4.8, reviews: 141, beds: "2 dormitoare", guests: 4, sqm: 120, beach: "Acces direct la mare din terasă", market: "Magazine la câțiva pași", pharmacy: "Farmacie la 5 min", transport: "Aproape de autostradă, bus", airport: "Aeroport Catania — 55 min", highlights: ["Acces direct la mare", "Terasă pe plajă", "Bucătărie completă", "Garaj", "AC"], familyFriendly: "Acces direct la plajă din terasă! Restaurante și supermarketuri aproape.", reviewQuote: "Am stat o lună. Copilul a mers la plajă în fiecare zi direct de pe terasă!", link: "https://www.airbnb.com/s/Giardini-Naxos--Sicily/homes?checkin=2026-06-01&checkout=2026-07-01&adults=2&children=1&place_id=ChIJb1BNYuMRFBMRsLqm7VWLR1A", coordKey: "Giardini Naxos" },
  { id: 15, name: "Apartament Oikos — lângă Taormina", zone: "Giardini Naxos", location: "Giardini Naxos", price: 650, rating: 4.6, reviews: 72, beds: "1 dormitor + canapea", guests: 4, sqm: 60, beach: "5 min pe jos", market: "Supermarket la 300m", pharmacy: "Farmacie la 400m", transport: "Bus spre Taormina la 200m", airport: "Aeroport Catania — 50 min", highlights: ["Renovat complet", "Bucătărie deschisă", "Wi-Fi", "AC", "Priveliște"], familyFriendly: "Liniștit dar accesibil. Vedere frumoasă, ușor de ajuns în Taormina.", reviewQuote: "Vacanță perfectă! La 5 minute de plajă, Taormina la un bus distanță.", link: "https://www.airbnb.com/s/Giardini-Naxos--Sicily/homes?checkin=2026-05-15&checkout=2026-06-15&adults=2&children=1&place_id=ChIJb1BNYuMRFBMRsLqm7VWLR1A", coordKey: "Giardini Naxos" },
  { id: 16, name: "Holiday Home Stazzo — Acireale", zone: "Acireale", location: "Stazzo, Acireale", price: 550, rating: 4.7, reviews: 86, beds: "2 dormitoare", guests: 4, sqm: 70, beach: "160m — mare", market: "Supermarket la 500m", pharmacy: "Farmacie la 1km", transport: "Bus local", airport: "Aeroport Catania — 25 min", highlights: ["Garaj/parking", "TV", "Internet", "Mașină de spălat", "Construit 2006-2009"], familyFriendly: "Explicit potrivit pt familii cu copii mici! Pătuț și scaun gratuit la cerere.", reviewQuote: "Apartamente îngrijite, la 160m de mare. Perfecte pt familii cu copii mici!", link: "https://www.airbnb.com/s/Acireale--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1&place_id=ChIJ-2VrwEn4ExMR0IVAVDGQOYU", coordKey: "Stazzo Acireale" },
  { id: 17, name: "AcquaMarina — Stazzo d'Acireale", zone: "Acireale", location: "Stazzo d'Acireale", price: 520, rating: 4.7, reviews: 94, beds: "1 dormitor", guests: 3, sqm: 45, beach: "Câteva minute — plajă", market: "Magazine la 400m", pharmacy: "Farmacie la 800m", transport: "Bus spre Catania", airport: "Aeroport Catania — 20 min", highlights: ["Piscină", "Grădină mare", "Parking gratuit", "2 balcoane", "Biciclete de închiriat"], familyFriendly: "Piscină și grădină mare — copiii se pot juca în siguranță. Foarte curat.", reviewQuote: "Oază de liniște! Piscina e fantastică, plaja e aproape. Super pt copii.", link: "https://www.airbnb.com/s/Acireale--Sicily/homes?checkin=2026-05-15&checkout=2026-06-15&adults=2&children=1&place_id=ChIJ-2VrwEn4ExMR0IVAVDGQOYU", coordKey: "Stazzo Acireale" },
  { id: 18, name: "Riposto Sea View — Etna & Mare", zone: "Acireale", location: "Riposto, Catania", price: 480, rating: 4.8, reviews: 108, beds: "2 dormitoare", guests: 6, sqm: 75, beach: "Acces direct din grădină", market: "Centru oraș la 500m", pharmacy: "Farmacie la 600m", transport: "Gară tren (acces Catania + Taormina)", airport: "Aeroport Catania — 30 min", highlights: ["Grădină privată", "Vedere Etna", "Terasă + jacuzzi", "Bucătărie modernă", "Wi-Fi"], familyFriendly: "Cel mai mic preț! Riposto e liniștit, cu tren spre Catania. Grădina e perfectă.", reviewQuote: "Vedere la Etna de pe terasă! Gazde prietenoase, oraș autentic.", link: "https://www.airbnb.com/s/Acireale--Sicily/homes?checkin=2026-05-15&checkout=2026-06-15&adults=2&children=1&place_id=ChIJ-2VrwEn4ExMR0IVAVDGQOYU", coordKey: "Riposto" },
  { id: 19, name: "Apartament Modern — Campofelice", zone: "Campofelice", location: "Campofelice di Roccella", price: 500, rating: 4.5, reviews: 45, beds: "2 dormitoare", guests: 4, sqm: 60, beach: "Plajă la 10 min pe jos", market: "Supermarket la 300m", pharmacy: "Farmacie la 500m", transport: "Gară tren (Palermo 45 min, Cefalù 15 min)", airport: "Aeroport Palermo — 45 min", highlights: ["Parter", "Bucătărie/living", "Cameră utilități", "AC", "Mobilat modern"], familyFriendly: "Zonă liniștită, între Palermo și Cefalù. Preț excelent, la parter.", reviewQuote: "Apartament modern și curat. Zonă liniștită, perfectă pt familii.", link: "https://www.airbnb.com/s/Campofelice-di-Roccella--Sicily/homes?checkin=2026-05-01&checkout=2026-06-01&adults=2&children=1", coordKey: "Campofelice" },
  { id: 20, name: "Sicilia Etna Mare — Mascali", zone: "Acireale", location: "Mascali, Catania", price: 650, rating: 4.6, reviews: 73, beds: "4 dormitoare", guests: 8, sqm: 130, beach: "Fondachello Beach la câțiva pași", market: "Supermarket la 400m", pharmacy: "Farmacie la 500m", transport: "Riposto la 5 min (tren)", airport: "Aeroport Catania — 35 min", highlights: ["Piscină privată împrejmuită", "4 dormitoare", "2 băi", "Terasă mare", "Biciclete"], familyFriendly: "Vilă cu piscină împrejmuită — sigură pt copii! Plaja Fondachello la pași.", reviewQuote: "Vilă spațioasă cu piscină privată. Plaja Fondachello e perfectă pt copii!", link: "https://www.airbnb.com/s/Mascali--Sicily/homes?checkin=2026-06-01&checkout=2026-07-01&adults=2&children=1", coordKey: "Mascali" }
];

const zones = [...new Set(properties.map(p => p.zone))];
const zoneColors = { "Palermo": { bg: "#FFF3E0", accent: "#D84315", light: "#FFE0B2" }, "Cefalù": { bg: "#E8F5E9", accent: "#2E7D32", light: "#C8E6C9" }, "Catania": { bg: "#E3F2FD", accent: "#1565C0", light: "#BBDEFB" }, "Giardini Naxos": { bg: "#FCE4EC", accent: "#C62828", light: "#F8BBD0" }, "Acireale": { bg: "#F3E5F5", accent: "#6A1B9A", light: "#E1BEE7" }, "Campofelice": { bg: "#FFF8E1", accent: "#E65100", light: "#FFF9C4" } };
const zoneDescriptions = { "Palermo": "Capitala Siciliei. Mondello = cea mai frumoasă plajă, nisip fin. Transport excelent.", "Cefalù": "Orășel de coastă cu plajă superbă și catedrală normandă. Tren direct spre Palermo (~1h).", "Catania": "Al doilea oraș, poalele Etnei. Aeroportul principal, prețuri mici, viață vibrantă.", "Giardini Naxos": "Stațiune balneară lângă Taormina. Plaje, apă caldă. ~50 min de Catania airport.", "Acireale": "Coastă autentică între Catania și Taormina. Prețuri mici, liniște, vedere Etna.", "Campofelice": "Sat liniștit între Palermo și Cefalù. Cele mai mici prețuri + acces tren." };
const zoneEmojis = { "Palermo": "🏛️", "Cefalù": "⛪", "Catania": "🌋", "Giardini Naxos": "🏖️", "Acireale": "🍋", "Campofelice": "🌾" };

function MiniMap({ lat, lng, name }) {
  return (
    <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid #e0e0e0", position: "relative" }}>
      <iframe src={`https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`} width="100%" height="200" style={{ border: 0, display: "block" }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Map ${name}`} />
      <a href={`https://www.google.com/maps?q=${lat},${lng}`} target="_blank" rel="noopener noreferrer" style={{ position: "absolute", bottom: "8px", right: "8px", background: "rgba(255,255,255,0.95)", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", color: "#1565C0", textDecoration: "none", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }}>
        Deschide in Google Maps
      </a>
    </div>
  );
}

export default function SicilyRentals() {
  const [selectedZone, setSelectedZone] = useState("all");
  const [expandedCard, setExpandedCard] = useState(null);
  const [sortBy, setSortBy] = useState("price");
  const filtered = selectedZone === "all" ? properties : properties.filter(p => p.zone === selectedZone);
  const sorted = [...filtered].sort((a, b) => { if (sortBy === "price") return a.price - b.price; if (sortBy === "rating") return b.rating - a.rating; if (sortBy === "reviews") return b.reviews - a.reviews; return 0; });

  return (
    <div style={{ fontFamily: "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif", background: "#FAF9F6", minHeight: "100vh", color: "#2D2D2D" }}>
      <div style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #2d6a4f 40%, #e07b39 100%)", padding: "36px 20px 28px", color: "white", textAlign: "center" }}>
        <div style={{ fontSize: "12px", letterSpacing: "5px", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>Ghid de inchiriere | Mai - Iulie 2026</div>
        <h1 style={{ fontSize: "28px", fontWeight: "400", margin: "0 0 6px", lineHeight: 1.2, fontFamily: "Georgia, serif" }}>20 Proprietati in Sicilia</h1>
        <p style={{ fontSize: "14px", opacity: 0.85, maxWidth: "460px", margin: "0 auto 16px", lineHeight: 1.4 }}>Familie cu copil de 2 ani | 480 - 800 euro/luna | Cu harta pentru fiecare</p>
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
          {["Aeroport", "Plaja", "Market", "Farmacie", "Transport", "Harti"].map((t, i) => (
            <span key={i} style={{ fontSize: "11px", background: "rgba(255,255,255,0.15)", padding: "3px 10px", borderRadius: "20px" }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ padding: "12px 16px", background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
            <button onClick={() => setSelectedZone("all")} style={{ padding: "5px 12px", borderRadius: "18px", border: "none", cursor: "pointer", fontSize: "12px", background: selectedZone === "all" ? "#2D2D2D" : "#f0f0f0", color: selectedZone === "all" ? "#fff" : "#555" }}>Toate ({properties.length})</button>
            {zones.map(z => (
              <button key={z} onClick={() => setSelectedZone(z)} style={{ padding: "5px 12px", borderRadius: "18px", border: "none", cursor: "pointer", fontSize: "12px", background: selectedZone === z ? zoneColors[z].accent : zoneColors[z].light, color: selectedZone === z ? "#fff" : zoneColors[z].accent }}>{zoneEmojis[z]} {z} ({properties.filter(p => p.zone === z).length})</button>
            ))}
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "5px 10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "12px", background: "#fff", cursor: "pointer" }}>
            <option value="price">Pret</option>
            <option value="rating">Rating</option>
            <option value="reviews">Review-uri</option>
          </select>
        </div>
        {selectedZone !== "all" && (
          <div style={{ marginTop: "8px", padding: "8px 12px", borderRadius: "8px", background: zoneColors[selectedZone].bg, fontSize: "12px", lineHeight: 1.5, color: zoneColors[selectedZone].accent }}>
            {zoneEmojis[selectedZone]} <strong>{selectedZone}:</strong> {zoneDescriptions[selectedZone]}
          </div>
        )}
      </div>

      <div style={{ padding: "16px", maxWidth: "880px", margin: "0 auto" }}>
        {sorted.map((p, idx) => {
          const isExpanded = expandedCard === p.id;
          const zc = zoneColors[p.zone];
          const coords = propertyCoords[p.coordKey];
          return (
            <div key={p.id} style={{ background: "#fff", borderRadius: "12px", marginBottom: "14px", overflow: "hidden", boxShadow: isExpanded ? "0 4px 16px rgba(0,0,0,0.1)" : "0 1px 4px rgba(0,0,0,0.06)", border: `1px solid ${isExpanded ? zc.accent + "44" : "#eee"}`, transition: "all 0.2s" }}>
              <div style={{ display: "flex", cursor: "pointer", minHeight: "120px" }} onClick={() => setExpandedCard(isExpanded ? null : p.id)}>
                <div style={{ width: "56px", minHeight: "120px", flexShrink: 0, background: `linear-gradient(135deg, ${zc.accent}, ${zc.accent}88)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px" }}>
                  <span style={{ fontSize: "24px" }}>{zoneEmojis[p.zone]}</span>
                  <span style={{ fontSize: "11px", color: "#fff", fontWeight: "bold" }}>#{idx + 1}</span>
                </div>
                <div style={{ flex: 1, padding: "12px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", flexWrap: "wrap" }}>
                      <div style={{ flex: 1, minWidth: "180px" }}>
                        <h3 style={{ margin: "0 0 3px", fontSize: "15px", fontWeight: "600", lineHeight: 1.3 }}>{p.name}</h3>
                        <div style={{ fontSize: "11px", color: "#999" }}>{p.location}</div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontSize: "22px", fontWeight: "700", color: zc.accent }}>{p.price} EUR</div>
                        <div style={{ fontSize: "10px", color: "#aaa" }}>/ luna</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "8px", fontSize: "11px", color: "#777" }}>
                    <span>Rating: {p.rating} ({p.reviews})</span>
                    <span>{p.beds}</span>
                    <span>{p.guests} persoane</span>
                    <span>{p.sqm}m2</span>
                  </div>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "6px" }}>
                    <span style={{ fontSize: "10px", background: "#E8F5E9", color: "#2E7D32", padding: "2px 7px", borderRadius: "10px" }}>{p.beach}</span>
                    <span style={{ fontSize: "10px", background: "#E3F2FD", color: "#1565C0", padding: "2px 7px", borderRadius: "10px" }}>{p.airport}</span>
                  </div>
                  <div style={{ fontSize: "10px", color: "#bbb", marginTop: "4px" }}>{isExpanded ? "Click pt a inchide" : "Click pt detalii + harta"}</div>
                </div>
              </div>

              {isExpanded && (
                <div style={{ padding: "0 14px 14px", borderTop: `1px solid ${zc.light}` }}>
                  <div style={{ marginTop: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", color: zc.accent }}>Locatie pe harta</div>
                    <MiniMap lat={coords.lat} lng={coords.lng} name={p.name} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px", marginTop: "12px" }}>
                    <div style={{ background: "#FAFAFA", borderRadius: "8px", padding: "10px" }}>
                      <div style={{ fontSize: "12px", fontWeight: "600", marginBottom: "6px", color: zc.accent }}>Proximitate</div>
                      <div style={{ fontSize: "11px", lineHeight: 1.8, color: "#555" }}>
                        <div>Plaja: {p.beach}</div>
                        <div>Market: {p.market}</div>
                        <div>Farmacie: {p.pharmacy}</div>
                        <div>Transport: {p.transport}</div>
                        <div>Aeroport: {p.airport}</div>
                      </div>
                    </div>
                    <div style={{ background: "#FAFAFA", borderRadius: "8px", padding: "10px" }}>
                      <div style={{ fontSize: "12px", fontWeight: "600", marginBottom: "6px", color: zc.accent }}>Dotari</div>
                      <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                        {p.highlights.map((h, i) => (
                          <span key={i} style={{ fontSize: "10px", background: zc.light, color: zc.accent, padding: "2px 7px", borderRadius: "6px" }}>{h}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ background: "#FAFAFA", borderRadius: "8px", padding: "10px" }}>
                      <div style={{ fontSize: "12px", fontWeight: "600", marginBottom: "6px", color: zc.accent }}>Family-Friendly</div>
                      <div style={{ fontSize: "11px", lineHeight: 1.6, color: "#555" }}>{p.familyFriendly}</div>
                    </div>
                  </div>
                  <div style={{ marginTop: "10px", padding: "10px 14px", background: zc.bg, borderRadius: "8px", borderLeft: `3px solid ${zc.accent}`, fontSize: "12px", fontStyle: "italic", color: "#555", lineHeight: 1.5 }}>
                    &quot;{p.reviewQuote}&quot;
                  </div>
                  <div style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "7px 16px", background: zc.accent, color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "12px" }}>Cauta pe Airbnb in zona</a>
                    <a href={`https://www.google.com/maps?q=${coords.lat},${coords.lng}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "7px 16px", background: "#f5f5f5", color: "#333", borderRadius: "8px", textDecoration: "none", fontSize: "12px", border: "1px solid #ddd" }}>Google Maps</a>
                    <button onClick={e => { e.stopPropagation(); setExpandedCard(null); }} style={{ padding: "7px 16px", background: "#f5f5f5", color: "#888", borderRadius: "8px", border: "1px solid #eee", fontSize: "12px", cursor: "pointer" }}>Inchide</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ padding: "20px 16px 40px", maxWidth: "880px", margin: "0 auto" }}>
        <div style={{ background: "#fff", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "10px", marginTop: 0 }}>Rezumat rapid</h3>
          <div style={{ fontSize: "12px", lineHeight: 1.9, color: "#555" }}>
            <p style={{ margin: "0 0 8px" }}><strong>Cel mai mic pret:</strong> Riposto Sea View — 480 EUR/luna</p>
            <p style={{ margin: "0 0 8px" }}><strong>Cel mai bun rating:</strong> Quattro Canti (4.9, 203 review-uri)</p>
            <p style={{ margin: "0 0 8px" }}><strong>Cel mai aproape de plaja:</strong> Seafront Giardini Naxos — acces direct</p>
            <p style={{ margin: "0 0 8px" }}><strong>Top pt copii:</strong> Holiday Home Stazzo (patut gratis), AcquaMarina (piscina)</p>
            <p style={{ margin: "0 0 12px" }}><strong>Platforme:</strong> Airbnb (monthly), Idealista.it, LongTermLettings.com, CozyCozy.com</p>
            <div style={{ padding: "10px 14px", background: "#FFF3E0", borderRadius: "8px", fontSize: "11px", lineHeight: 1.7 }}>
              <strong>Sfat:</strong> Pt 1-2 luni, negociaza direct cu gazdele — pe Airbnb reduceri 20-50% la monthly stays. Rezerva din timp (mai-iulie = sezon), verifica AC, si intreaba de patut/scaun pt copilul de 2 ani.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
