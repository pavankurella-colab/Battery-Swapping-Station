export function calculateDynamicRange({
  soc,
  voltage,
  current,
  temperature
}: {
  soc: number;
  voltage: number;
  current: number;
  temperature: number;
}) {
  // 🔋 Total battery energy (Wh)
  const TOTAL_ENERGY = 1600;

  // ⚡ Available energy
  const availableEnergy = (soc / 100) * TOTAL_ENERGY;

  // ⚙️ Base consumption (Wh/km)
  let consumption = 35; 
  // (Typical for electric scooter ~30–40 Wh/km)

  // 🌡 Temperature effect
  if (temperature > 40) consumption *= 1.1;
  if (temperature < 15) consumption *= 1.15;

  // ⚡ Current effect (load approximation)
  if (Math.abs(current) > 10) consumption *= 1.2;

  // 🔥 Safety margin
  const safeEnergy = availableEnergy * 0.85;

  // 🚗 Final range
  const range = safeEnergy / consumption;

  return {
    range: range.toFixed(2),
    consumption: consumption.toFixed(2),
    availableEnergy: availableEnergy.toFixed(2)
  };
}