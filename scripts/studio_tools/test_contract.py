from unittest import TestCase,main
from unittest.mock import Mock
from tempfile import TemporaryDirectory
from pathlib import Path
import subprocess
import wave
from contract import stage,current,read,write,key,validate_shot,check_voice,digest
from performance import signal
from short import speech_changes

class Gates(TestCase):
    def setUp(self):
        tmp=TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root=Path(tmp.name)
        self.path=self.root/'manifest.json'
        write(self.path,{"stage_status":{}})
        self.asset=self.root/'take.wav'

    def test_no_unrequested_fallback(self):
        for error in [PermissionError("credentials"), RuntimeError("quota"),MemoryError("OOM"),
                      subprocess.CalledProcessError(1,"render")]:
            fake=Mock(side_effect=error)
            with self.assertRaises(type(error)):
                stage(self.path,"test",fake)
            fake.assert_called_once()
            self.assertEqual(read(self.path)["stage_status"]["test"]["status"],"fail")

    def test_resume(self):
        self.asset.write_bytes(b'abc')
        stage(self.path,"fake",lambda:self.asset)
        state=read(self.path)["stage_status"]["fake"]
        self.assertTrue(current(state))
        self.asset.write_bytes(b'ab')
        self.assertFalse(current(state))
        self.assertNotEqual(key({"id":1},{"pace":1}),key({"id":1},{"pace":2}))

    def test_identity(self):
        self.asset.write_bytes(b'abc')
        valid=dict(status="temporary",id="a",cloud=False,reference="take.wav",reference_sha256=digest(self.asset))
        check_voice(valid,dict(voice="a"),self.root)
        for diff in [dict(status="pending"),dict(cloud=True),dict(reference_sha256="wrong"),dict(id="b")]:
            with self.assertRaises(ValueError):
                check_voice(valid|diff,dict(voice="a"),self.root)

    def test_license(self):
        from contract import check_asset
        for file,license in [("absent.svg","Original"),("manifest.json","")]:
            with self.assertRaises(ValueError):
                check_asset(dict(path=file,license=license),self.root)

    def test_audio(self):
        with wave.open(str(self.asset),"wb") as w:
            w.setparams((1,2,16000,0,'NONE','none'))
            w.writeframes(bytes(32000))
        with self.assertRaises(ValueError):
            signal(self.asset)
        for sentence in ("water","the apple","the water water"):
            self.assertTrue(speech_changes(dict(raw_words=[dict(word=sentence)]),"the water"))

    def test_shot(self):
        shot=dict(caption_zone=[80,1200,900,1490],shot_size="wide",camera="pan",subject="leaf",
                  action="dry",transition="cut",claim_ids=["a"],asset_ids=["b"],sfx_ids=[],
                  startFrame=0,endFrame=30,startSec=0,endSec=1)
        validate_shot(shot,{"b"},{"a"},set())
        for bad in [dict(action=""),dict(asset_ids=["z"]),dict(caption_zone=[80,1300,920,1570]),dict(endFrame=32)]:
            with self.assertRaises(ValueError):
                validate_shot(shot|bad,{"b"},{"a"},set())

if __name__=="__main__":
    main()
