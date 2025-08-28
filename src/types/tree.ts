// src/types/tree.ts

export interface Tree {
  id: string;                // ID único
  name: string;              // Nombre común, ej. "Roble"
  scientificName: string;    // Nombre científico, ej. "Quercus robur"
  bestPlantingSeason: string; // Mejor temporada para plantar, ej. "Primavera", "Otoño"
  careInstructions: string;  // Instrucciones generales de cuidado
  wateringFrequency: string; // Frecuencia de riego, ej. "Dos veces por semana"
  sunlight: string;          // Tipo de luz solar, ej. "Sol pleno", "Sombra parcial"
  soilType: string;          // Tipo de suelo, ej. "Bien drenado", "Arcilloso"
}
