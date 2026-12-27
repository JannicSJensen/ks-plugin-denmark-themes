"""Check selection of the external plugin SDK."""
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from kiosk_sdk import sdk_sources


class KioskSdkTests(unittest.TestCase):
    def test_requires_an_sdk_checkout_with_java_sources(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaisesRegex(ValueError, 'Set KIOSK_PLUGIN_SDK'):
                sdk_sources()
        with tempfile.TemporaryDirectory() as directory:
            with patch.dict(os.environ, {'KIOSK_PLUGIN_SDK': directory}):
                with self.assertRaisesRegex(ValueError, 'No SDK Java sources'):
                    sdk_sources()
                source = Path(directory) / 'sdk/src/me/jxl/kiosk/plugins/PluginHost.java'
                source.parent.mkdir(parents=True)
                source.write_text('interface PluginHost {}')
                self.assertEqual(sdk_sources(), [source])


if __name__ == '__main__':
    unittest.main()
