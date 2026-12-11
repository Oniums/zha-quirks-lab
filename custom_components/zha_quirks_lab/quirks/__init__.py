"""Manage the model-specific entries owned by this experiment."""

from zha.quirks import DEVICE_REGISTRY, QUIRK_REGISTRY_ENTRY_ATTR, DeviceMatch

from .snzb09p import SONOFF_SNZB09P, SONOFF_SNZB09P_CHIME

ENTRIES = (SONOFF_SNZB09P, SONOFF_SNZB09P_CHIME)


def register_entries(registry=DEVICE_REGISTRY):
    """Yield to an existing handler for the same manufacturer and model."""
    model = ("SONOFF", "SNZB-09P")
    if any(
        isinstance(entry.device_match, DeviceMatch)
        and model in entry.device_match.applies_to
        for entry in registry
    ):
        return ()
    for entry in ENTRIES:
        registry.register(entry)
    return ENTRIES


def unregister_entries(entries, registry=DEVICE_REGISTRY):
    """Remove only this integration's registrations."""
    for entry in entries:
        if any(current is entry for current in registry):
            registry.remove(entry)


def needs_reload(devices, entries, registry=DEVICE_REGISTRY):
    """Only a target restored with a different entry needs a ZHA reload."""
    for device in devices:
        if (device.manufacturer, device.model) != ("SONOFF", "SNZB-09P"):
            continue
        expected = registry.match_entry(device)
        if any(expected is item for item in entries) and (
            getattr(device, QUIRK_REGISTRY_ENTRY_ATTR, None) is not expected
        ):
            return True
    return False
