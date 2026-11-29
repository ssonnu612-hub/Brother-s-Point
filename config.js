// ===== SIRF IS FILE KO BADLEIN =====
const CONFIG = {
  name: "BROTHER'S POINT",

  // Country code ke saath, bina + ya space ke. Example: 919876543210
  whatsapp: "919861480991",

  // Website online daalne ke baad uska link yahan likhein (QR isi se banega)
  // Example: "https://myrestaurant.netlify.app/"
  siteUrl: "https://ssonnu612-hub.github.io/Brother-s-Point/",

  totalTables: 10,

  // Restaurant ki location (location.html se milegi). Example: lat: 20.123456, lng: 85.123456
  lat: 20.296691,
  lng: 86.526542,
  radiusMeters: 100, // itni doori tak order ho sakta hai

  menu: [
    { category: "Menu", items: [
      { name: "Chowmein", price: 50 },
      { name: "Egg Roll", price: 50, veg: false },
      { name: "Boiled Egg", price: 10, veg: false },
      { name: "Chicken Biryani", price: 130, veg: false },
      { name: "Veg Biryani", price: 100, veg: true },
      { name: "Mutton Biryani", price: 230, veg: false },
      { name: "Chicken Pakoda", price: 150, veg: false }
    ]}
  ]
};
