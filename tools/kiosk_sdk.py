"""Locate the separately checked out Kiosk Satellite plugin SDK."""
import os
from pathlib import Path


def sdk_sources():
    checkout = os.environ.get('KIOSK_PLUGIN_SDK')
    if not checkout:
        raise ValueError('Set KIOSK_PLUGIN_SDK to the upstream plugin SDK checkout.')
    source_dir = Path(checkout) / 'sdk' / 'src'
    sources = sorted(source_dir.rglob('*.java'))
    if not sources:
        raise ValueError(f'No SDK Java sources found in {source_dir}.')
    return sources
