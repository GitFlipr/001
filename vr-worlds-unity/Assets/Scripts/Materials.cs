using UnityEngine;

namespace VRWorlds
{
    /// <summary>URP material helpers shared by the procedural worlds.</summary>
    public static class Materials
    {
        static Shader LitShader => Shader.Find("Universal Render Pipeline/Lit");

        public static Material Opaque(Color color)
        {
            var material = new Material(LitShader);
            material.SetColor("_BaseColor", color);
            material.SetFloat("_Smoothness", 0.1f);
            return material;
        }

        public static Material Emissive(Color color, float intensity)
        {
            var material = Opaque(color * 0.2f);
            material.EnableKeyword("_EMISSION");
            material.SetColor("_EmissionColor", color * intensity);
            return material;
        }
    }
}
