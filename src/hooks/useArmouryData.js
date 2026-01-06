// src/hooks/useArmouryData.js
import { useState, useEffect } from "react";

export default function useArmouryData(type) {
  const [data, setData] = useState([]);
  useEffect(() => {
    // Death-themed protection kits data
    const dataMap = {
      rifles: [
        { name: "AK-47", caliber: "7.62mm" },
        { name: "M4 Carbine", caliber: "5.56mm" },
      ],
      pistols: [
        { name: "Glock 17", caliber: "9mm" },
        { name: "Desert Eagle", caliber: ".50 AE" },
      ],
      protectionKits: [
        {
          name: "Death's Kevlar Vest",
          protection: "Level IIIA+",
          image: "/images/death-kevlar-vest.webp",
          level: "DEATH",
          material: "Reinforced Kevlar + Steel Plates",
          weight: "3.2kg",
          special: "Blood-stained from Death's previous victims. Enhanced with demonic runes for extra protection."
        },
        {
          name: "Skull Crusher Helmet",
          protection: "Level IIIA",
          image: "/images/skull-helmet.webp",
          level: "SKULL",
          material: "Ballistic Steel + Titanium",
          weight: "1.8kg",
          special: "Features skull engravings that strike fear into enemies. Night vision compatible."
        },
        {
          name: "Death's Shadow Armor",
          protection: "Level IV",
          image: "/images/shadow-armor.webp",
          level: "SHADOW",
          material: "Ceramic Plates + Kevlar Weave",
          weight: "4.5kg",
          special: "Black as Death's shadow. Makes wearer nearly invisible in darkness."
        },
        {
          name: "Blood Guard Shield",
          protection: "Level III+",
          image: "/images/blood-shield.webp",
          level: "GUARDIAN",
          material: "Reinforced Polymer + Steel Core",
          weight: "2.1kg",
          special: "Absorbs impact and channels Death's energy. Red glow intensifies under fire."
        },
        {
          name: "Demon Skin Suit",
          protection: "Level II+",
          image: "/images/demon-suit.webp",
          level: "DEMON",
          material: "Kevlar + Leather + Steel Mesh",
          weight: "2.8kg",
          special: "Flexible armor that moves like demonic skin. Resistant to blades and bullets."
        },
        {
          name: "Death's Final Guard",
          protection: "Level IV+",
          image: "/images/final-guard.webp",
          level: "FINAL",
          material: "Titanium + Ceramic + Kevlar",
          weight: "5.2kg",
          special: "Ultimate protection forged in Death's realm. Can stop armor-piercing rounds."
        }
      ],
      rpgBazuka: [
        { name: "RPG-7", caliber: "40mm" },
        { name: "Bazooka M1", caliber: "60mm" },
      ],
    };
    setData(dataMap[type] || []);
  }, [type]);
  return data;
}
