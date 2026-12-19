// ===== Einstellungen für Sapore Italiano Orders =====
// Hier stehen die Supabase-Daten und die Namen der Mitarbeiter (keine PINs!).
window.APP_CONFIG = {
  restaurant: "Sapore Italiano",

  // Supabase → Project Settings → API (bzw. "Data API")
  // Leer lassen = Demo-Modus (Bestellungen bleiben nur auf diesem Gerät)
  supabaseUrl: "https://bwvtnwsiehzviwpftzgs.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3dnRud3NpZWh6dml3cGZ0emdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NjM0OTAsImV4cCI6MjExMjEzOTQ5MH0.VkAILNH8q9plnaDmB-CW27YmuXXOjr_0mdlN6Py0nLM",

  // Mitarbeiter im Service – nur Namen. Die PINs stehen NICHT hier (diese Datei ist öffentlich lesbar).
  // PINs ändert der Chef in der App unter 🔒 PINs; gespeichert werden sie nur verschlüsselt (online: Supabase, offline: Laptop).
  staff: ["Sahil", "Saiem", "Samil", "Salome"],

  tables: 30,           // Anzahl Tische
  drinksToKitchen: false // false = reine Getränke-Bestellungen gehen nicht an die Küche
};
