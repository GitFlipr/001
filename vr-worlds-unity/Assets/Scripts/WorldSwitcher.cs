using UnityEngine;
using UnityEngine.InputSystem;

namespace VRWorlds
{
    /// <summary>
    /// Entry point: builds the first world on start and cycles through the rest
    /// on the bound input action (primary button on either controller, or the
    /// Tab key when running in the editor without a headset).
    /// </summary>
    public class WorldSwitcher : MonoBehaviour
    {
        [SerializeField] InputActionReference nextWorldAction;

        GameObject current;
        int index;

        void OnEnable()
        {
            if (nextWorldAction != null)
            {
                nextWorldAction.action.performed += OnNextWorld;
                nextWorldAction.action.Enable();
            }

            Load(0);
        }

        void OnDisable()
        {
            if (nextWorldAction != null)
            {
                nextWorldAction.action.performed -= OnNextWorld;
            }
        }

        void Update()
        {
            if (Keyboard.current != null && Keyboard.current.tabKey.wasPressedThisFrame)
            {
                Next();
            }
        }

        void OnNextWorld(InputAction.CallbackContext context) => Next();

        void Next() => Load((index + 1) % WorldDefinition.All.Length);

        void Load(int nextIndex)
        {
            if (current != null)
            {
                Destroy(current);
            }

            index = nextIndex;
            current = WorldBuilder.Build(WorldDefinition.All[index], transform);
        }
    }
}
