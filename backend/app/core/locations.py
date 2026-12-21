"""Offline global country, subdivision, and city lookup helpers."""

from __future__ import annotations

from functools import lru_cache
from typing import Any

from countrystatecity_countries import (
    get_cities_of_country,
    get_cities_of_state,
    get_countries,
    get_country_by_code,
    get_states_of_country,
)

COUNTRIES = [
    {
        "code": country.iso2,
        "name": country.name,
        "flag": country.emoji,
        "phone_code": country.phone_code,
        "currency": country.currency or "USD",
        "time_zone": (country.timezones[0].get("zoneName") if country.timezones else "UTC"),
        "languages": ["en"],
    }
    for country in sorted(get_countries(), key=lambda item: item.name.casefold())
]
COUNTRY_BY_CODE = {country["code"]: country for country in COUNTRIES}


def get_country(country_code: str) -> Any | None:
    return get_country_by_code(country_code.strip().upper())


@lru_cache(maxsize=256)
def location_options(parent_id: str, search: str = "", limit: int = 100) -> list[dict[str, str]]:
    """Return state options for a country or searchable city options for a state."""
    key = parent_id.strip().upper()
    normalized_search = search.strip().casefold()
    if key in COUNTRY_BY_CODE:
        states = get_states_of_country(key)
        if not states:
            country = get_country(key)
            return [{"id": f"{key}-ALL", "name": country.name, "type": "province"}]
        return [
            {"id": f"{key}-{state.state_code or state.id}", "name": state.name, "type": "province"}
            for state in sorted(states, key=lambda item: item.name.casefold())
        ]

    parts = key.split("-", 1)
    if len(parts) != 2 or parts[0] not in COUNTRY_BY_CODE:
        return []
    country_code, state_code = parts
    states = get_states_of_country(country_code)
    state = next(
        (item for item in states if str(item.state_code or item.id).upper() == state_code),
        None,
    )
    if state is None:
        if state_code != "ALL":
            return []
        cities = get_cities_of_country(country_code)
    else:
        all_cities = get_cities_of_country(country_code)
        cities = (
            get_cities_of_state(country_code, state.state_code)
            if state.state_code
            else [item for item in all_cities if item.state_id == state.id]
        )
    matches = [item for item in cities if not normalized_search or normalized_search in item.name.casefold()]
    matches.sort(key=lambda item: item.name.casefold())
    return [{"id": str(city.id), "name": city.name, "type": "city"} for city in matches[:limit]]


def country_has_location(country_code: str, province: str, city: str) -> bool:
    """Validate a submitted profile location against the offline global dataset."""
    country = get_country(country_code)
    if country is None:
        return False
    states = get_states_of_country(country.iso2)
    if states:
        state = next((item for item in states if item.name.casefold() == province.strip().casefold()), None)
        if state is None:
            return False
        all_cities = get_cities_of_country(country.iso2)
        cities = (
            get_cities_of_state(country.iso2, state.state_code)
            if state.state_code is not None
            else [item for item in all_cities if item.state_id == state.id]
        )
    else:
        if province.strip().casefold() != country.name.casefold():
            return False
        cities = get_cities_of_country(country.iso2)
    return any(item.name.casefold() == city.strip().casefold() for item in cities)
