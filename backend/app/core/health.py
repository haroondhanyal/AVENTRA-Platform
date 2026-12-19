from app.storage.json_store import JsonStore


def storage_is_ready(store: JsonStore) -> bool:
    return store.is_ready()
