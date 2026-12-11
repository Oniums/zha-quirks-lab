"""Serve the dashboard card bundled with this integration."""

from pathlib import Path

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.loader import async_get_integration

from .const import DOMAIN

CARD_PATH = "/zha_quirks_lab/snzb09p-card.js"


async def async_register_card(hass, entry):
    """Register the static route once and load the module while the entry is active."""
    integration = await async_get_integration(hass, DOMAIN)
    url = f"{CARD_PATH}?v={integration.version}"
    if CARD_PATH not in hass.data:
        module = Path(__file__).parent / "www" / "snzb09p-card.js"
        await hass.http.async_register_static_paths(
            [StaticPathConfig(CARD_PATH, str(module), cache_headers=False)]
        )
        hass.data[CARD_PATH] = True

    frontend.add_extra_js_url(hass, url)
    entry.async_on_unload(lambda: frontend.remove_extra_js_url(hass, url))
