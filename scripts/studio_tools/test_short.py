import shutil
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import short


class ProductionTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        shutil.copytree(short.ROOT / "templates/short-project-template", root / "templates/short-project-template")
        (root / "production").mkdir()
        short.write(root / "production/production-queue.json",
                    dict(nextProjectId=2, projects=[dict(projectId="001", slug="old", status="Idea")]))
        with patch.object(short, "ROOT", root):
            short.init("Test", "test")
        self.p = root / "projects/002-test"
        self.root = root

    def test_no_overwrite(self):
        with patch.object(short, "ROOT", self.root):
            with self.assertRaises(ValueError):
                short.init("Test", "test")
            with self.assertRaises(ValueError):
                short.init("Test", "../unsafe")

    def test_alignment(self):
        with self.assertRaises(ValueError):
            short.plan(self.p)
        path = self.p / "narration-direction.json"
        config = short.read(path)
        cue = config["cues"][0]
        cue.update(text="Watch closely.", emphasize=["closely"], visual_sync="Turn")
        config["cues"] = [cue]
        short.write(path, config)
        (self.p / "script.txt").write_text(cue["text"])
        alignment = self.p / "alignment.json"
        raw = dict(duration=1, completeness=dict(coverage=1, max_missing_run=0, repeated_words=[]),
                   words=[dict(word="Watch", start=0, end=.4), dict(word="closely", start=.5, end=1)])
        short.write(alignment, raw)
        self.assertEqual(short.plan(self.p, alignment)[0]["accents"][0]["frame"], 15)
        raw["completeness"]["max_missing_run"] = 1
        short.write(alignment, raw)
        with self.assertRaises(ValueError):
            short.plan(self.p, alignment)

    def test_substitution(self):
        change = short.speech_changes({"raw_words": [{"word": "cold"}]}, "hot")
        self.assertEqual(change[0]["expected"], ["hot"])

    def test_board(self):
        path = self.p / "storyboard.json"
        scene = dict(startSec=0, endSec=1, accentFrame=15, accentWord="turn", focalSubject="head",
                     before="left", after="right", continuity="still",
                     keys=[dict(frame=0, pose="left", easeToNext="smooth"), dict(frame=29, pose="right")])
        short.write(path, dict(scenes=[scene]))
        self.assertEqual(short.board_check(path, 30), 1)
        scene["keys"][1]["frame"] = 30
        short.write(path, dict(scenes=[scene]))
        with self.assertRaises(ValueError):
            short.board_check(path, 30)


if __name__ == "__main__":
    unittest.main()
