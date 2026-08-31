using UnityEngine;

namespace VRWorlds
{
    /// <summary>Breathing vertical scale used by the Neon Grid pillars.</summary>
    public class PulseScale : MonoBehaviour
    {
        [SerializeField] float phase;
        [SerializeField] float speed = 1.6f;
        [SerializeField] float amount = 1.6f;

        Vector3 baseScale;

        public void Configure(float startPhase)
        {
            phase = startPhase;
        }

        void Awake()
        {
            baseScale = transform.localScale;
        }

        void Update()
        {
            var pulse = 0.5f + 0.5f * Mathf.Sin(Time.time * speed + phase);
            var scale = baseScale;
            scale.y = baseScale.y * (1f + pulse * amount);
            transform.localScale = scale;
            transform.localPosition = new Vector3(
                transform.localPosition.x,
                scale.y,
                transform.localPosition.z);
        }
    }
}
