using UnityEngine;
using UnityEngine.XR.Interaction.Toolkit.Interactables;

namespace VRWorlds
{
    /// <summary>
    /// Builds a world from a <see cref="WorldDefinition"/> using primitives, so
    /// the whole project stays text-only and diffable.
    /// </summary>
    public static class WorldBuilder
    {
        const int GrabbableCount = 7;

        public static GameObject Build(WorldDefinition world, Transform parent)
        {
            var root = new GameObject(world.Name);
            root.transform.SetParent(parent, false);

            ApplyEnvironment(world);
            CreateGround(world, root.transform);
            CreateProps(world, root.transform);
            CreateGrabbables(world, root.transform);

            return root;
        }

        static void ApplyEnvironment(WorldDefinition world)
        {
            Camera.main.backgroundColor = world.SkyColor;
            Camera.main.clearFlags = CameraClearFlags.SolidColor;

            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.ExponentialSquared;
            RenderSettings.fogColor = world.FogColor;
            RenderSettings.fogDensity = world.FogDensity;
            RenderSettings.ambientLight = world.SkyColor * world.AmbientIntensity + Color.white * 0.05f;
        }

        static void CreateGround(WorldDefinition world, Transform parent)
        {
            var ground = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            ground.name = "Ground";
            ground.transform.SetParent(parent, false);
            ground.transform.localScale = new Vector3(60f, 0.05f, 60f);
            ground.GetComponent<Renderer>().sharedMaterial = Materials.Opaque(world.GroundColor);
        }

        static void CreateProps(WorldDefinition world, Transform parent)
        {
            for (var index = 0; index < world.PropCount; index++)
            {
                var angle = index / (float)world.PropCount * Mathf.PI * 2f;
                var radius = world.PropRadius + index * 7 % 13;
                var position = new Vector3(Mathf.Cos(angle) * radius, 0f, Mathf.Sin(angle) * radius);

                switch (world.Props)
                {
                    case PropKind.Peaks:
                        CreatePeak(world, parent, position, 14f + index * 11 % 17);
                        break;
                    case PropKind.Pillars:
                        CreatePillar(world, parent, position, index);
                        break;
                    case PropKind.Bamboo:
                        CreateBamboo(world, parent, position, 3f + index * 7 % 5 * 0.5f);
                        break;
                }
            }
        }

        static void CreatePeak(WorldDefinition world, Transform parent, Vector3 position, float height)
        {
            var peak = GameObject.CreatePrimitive(PrimitiveType.Cube);
            peak.name = "Peak";
            peak.transform.SetParent(parent, false);
            peak.transform.localPosition = position + Vector3.up * (height * 0.5f);
            peak.transform.localScale = new Vector3(12f, height, 12f);
            peak.transform.localRotation = Quaternion.Euler(0f, 45f, 0f);
            peak.GetComponent<Renderer>().sharedMaterial = Materials.Opaque(world.GroundColor * 1.3f);
        }

        static void CreatePillar(WorldDefinition world, Transform parent, Vector3 position, int index)
        {
            var pillar = GameObject.CreatePrimitive(PrimitiveType.Cube);
            pillar.name = "Pillar";
            pillar.transform.SetParent(parent, false);
            pillar.transform.localPosition = position + Vector3.up * 1.5f;
            pillar.transform.localScale = new Vector3(0.9f, 3f, 0.9f);
            pillar.GetComponent<Renderer>().sharedMaterial = Materials.Emissive(world.AccentColor, 1.4f);
            pillar.AddComponent<PulseScale>().Configure(index * 0.6f);
        }

        static void CreateBamboo(WorldDefinition world, Transform parent, Vector3 position, float height)
        {
            var stalk = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            stalk.name = "Bamboo";
            stalk.transform.SetParent(parent, false);
            stalk.transform.localPosition = position + Vector3.up * (height * 0.5f);
            stalk.transform.localScale = new Vector3(0.14f, height * 0.5f, 0.14f);
            stalk.GetComponent<Renderer>().sharedMaterial = Materials.Opaque(world.AccentColor);
        }

        static void CreateGrabbables(WorldDefinition world, Transform parent)
        {
            for (var index = 0; index < GrabbableCount; index++)
            {
                var angle = index / (float)GrabbableCount * Mathf.PI * 2f;
                var item = GameObject.CreatePrimitive(PrimitiveType.Sphere);
                item.name = "Grabbable";
                item.transform.SetParent(parent, false);
                item.transform.localPosition =
                    new Vector3(Mathf.Cos(angle) * 2.4f, 1.2f, Mathf.Sin(angle) * 2.4f);
                item.transform.localScale = Vector3.one * 0.35f;
                item.GetComponent<Renderer>().sharedMaterial = Materials.Emissive(world.AccentColor, 0.8f);

                var body = item.AddComponent<Rigidbody>();
                body.useGravity = false;
                body.isKinematic = false;
                body.linearDamping = 4f;
                body.angularDamping = 4f;

                item.AddComponent<XRGrabInteractable>();
            }
        }
    }
}
