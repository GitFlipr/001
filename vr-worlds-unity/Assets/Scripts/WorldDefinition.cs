using UnityEngine;

namespace VRWorlds
{
    /// <summary>
    /// Description of a procedurally built world. Worlds are generated at
    /// runtime so the project carries no binary scene or asset files.
    /// </summary>
    [System.Serializable]
    public struct WorldDefinition
    {
        public string Name;
        public Color SkyColor;
        public Color GroundColor;
        public Color AccentColor;
        public Color FogColor;
        public float FogDensity;
        public float AmbientIntensity;
        public int PropCount;
        public float PropRadius;
        public PropKind Props;

        public static readonly WorldDefinition[] All =
        {
            new WorldDefinition
            {
                Name = "Aurora Valley",
                SkyColor = new Color(0.02f, 0.03f, 0.08f),
                GroundColor = new Color(0.06f, 0.10f, 0.20f),
                AccentColor = new Color(0.29f, 0.88f, 0.77f),
                FogColor = new Color(0.04f, 0.06f, 0.14f),
                FogDensity = 0.012f,
                AmbientIntensity = 0.35f,
                PropCount = 22,
                PropRadius = 46f,
                Props = PropKind.Peaks,
            },
            new WorldDefinition
            {
                Name = "Neon Grid",
                SkyColor = new Color(0.03f, 0.00f, 0.06f),
                GroundColor = new Color(0.04f, 0.00f, 0.09f),
                AccentColor = new Color(1.00f, 0.18f, 0.53f),
                FogColor = new Color(0.07f, 0.00f, 0.17f),
                FogDensity = 0.02f,
                AmbientIntensity = 0.25f,
                PropCount = 16,
                PropRadius = 11f,
                Props = PropKind.Pillars,
            },
            new WorldDefinition
            {
                Name = "Zen Garden",
                SkyColor = new Color(0.86f, 0.92f, 0.95f),
                GroundColor = new Color(0.85f, 0.80f, 0.70f),
                AccentColor = new Color(0.48f, 0.63f, 0.36f),
                FogColor = new Color(0.86f, 0.92f, 0.95f),
                FogDensity = 0.006f,
                AmbientIntensity = 0.9f,
                PropCount = 26,
                PropRadius = 9f,
                Props = PropKind.Bamboo,
            },
        };
    }

    public enum PropKind
    {
        Peaks,
        Pillars,
        Bamboo,
    }
}
