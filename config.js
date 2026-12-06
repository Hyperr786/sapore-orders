// ===== Einstellungen für Sapore Italiano Orders =====
// Hier trägst du die Supabase-Daten und die Mitarbeiter-PINs ein.
window.APP_CONFIG = {
  restaurant: "Sapore Italiano",

  // Supabase → Project Settings → API (bzw. "Data API")
  // Leer lassen = Demo-Modus (Bestellungen bleiben nur auf diesem Gerät)
  supabaseUrl: "https://bwvtnwsiehzviwpftzgs.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3dnRud3NpZWh6dml3cGZ0emdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NjM0OTAsImV4cCI6MjExMjEzOTQ5MH0.VkAILNH8q9plnaDmB-CW27YmuXXOjr_0mdlN6Py0nLM",

  // Mitarbeiter im Service (Name + 4-stellige PIN)
  staff: [
    { name: "Sahil",  pin: "1111" },
    { name: "Saiem",  pin: "2222" },
    { name: "Samil",  pin: "3333" },
    { name: "Salome", pin: "4444" }
  ],
  kitchenPin: "0000",   // PIN für das Küchen-Tablet
  chefPin: "9999",      // PIN für Chef-Ansicht (Statistik, PDF, Tagesabschluss)

  tables: 30,           // Anzahl Tische
  drinksToKitchen: false // false = reine Getränke-Bestellungen gehen nicht an die Küche
};
