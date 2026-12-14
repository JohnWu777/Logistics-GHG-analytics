"""Read the portable 2025 release. Registry paths are always repository-relative."""
import hashlib
import json
import os
import shutil
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = json.loads((ROOT / "data/registry.json").read_text())
if not __debug__:
    raise RuntimeError("Checks require Python without -O")


def local(relative):
    path = (ROOT / relative).resolve()
    if not path.is_relative_to(ROOT) or Path(relative).is_absolute():
        raise ValueError(relative)
    return path


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def resolve(dataset_id):
    entry = INDEX[str(dataset_id)]
    path = local(entry["path"])
    if digest(path) != entry["sha256"]:
        raise ValueError(f"Digest mismatch: {dataset_id}")
    return path


def restore():
    expected = {v["path"]: v["sha256"] for v in INDEX.values()}
    plan = json.loads(local("data/restore.json").read_text())
    for name, pieces in plan.items():
        dest = local(name)
        if not dest.exists():
            dest.parent.mkdir(exist_ok=True, parents=True)
            with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
                work = Path(tmp) / "verified"
                with work.open("xb") as stream:
                    for piece in pieces:
                        src = local(piece["path"])
                        if digest(src) != piece["sha256"]:
                            raise ValueError(src)
                        with src.open("rb") as f:
                            shutil.copyfileobj(f, stream)
                if digest(work) != expected[name]:
                    raise ValueError(name)
                os.link(work, dest)
        if digest(dest) != expected[name]:
            raise ValueError(dest)
    for key in INDEX:
        resolve(key)
    print(f"Verified {len(INDEX)} objects including {len(plan)} reconstructed paths")


if __name__ == "__main__":
    restore()
