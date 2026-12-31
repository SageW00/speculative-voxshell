import json, subprocess, sys, os

PROJ = "/mnt/Windows/Copywriting/workshop/ws/voxshell"
CLI = "/home/sagewoo/.local/share/webstudio-community-cli/node_modules/.bin/webstudio"
ENV = dict(os.environ)
ENV["PATH"] = "/home/sagewoo/.nvm/versions/node/v22.24.0/bin:" + ENV["PATH"]
ENV["NODE_EXTRA_CA_CERTS"] = "/home/sagewoo/webstudio-self-host/caddy-local-root.crt"
ROOT = "vPHreUR2b6-clJUJmkhap"

def run(fragment_file, dry=False, index=None):
    fragment = open(os.path.join(PROJ, ".temp", fragment_file)).read()
    payload = {"parentInstanceId": ROOT, "fragment": fragment}
    if index is not None:
        payload["insertIndex"] = index
    if dry:
        payload["dryRun"] = True
    pf = os.path.join(PROJ, ".temp", fragment_file.replace(".jsx", ".json"))
    with open(pf, "w") as f:
        json.dump(payload, f)
    out = subprocess.run([CLI, "insert-fragment", "--input-file", pf],
                         capture_output=True, text=True, cwd=PROJ, env=ENV)
    txt = out.stdout
    i = txt.find("{")
    try:
        body, _ = json.JSONDecoder().raw_decode(txt[i:])
        if body.get("ok"):
            meta = body.get("meta", {}).get("session", {})
            ids = body.get("data", {}).get("rootInstanceIds")
            print(f"OK {fragment_file} dry={dry} version={meta.get('version')} roots={ids}")
        else:
            print(f"FAIL {fragment_file}\n{json.dumps(body)[:3000]}")
    except Exception:
        print(f"RAW {fragment_file}\n{(out.stdout + out.stderr)[:3000]}")

if __name__ == "__main__":
    dry = "--dry" in sys.argv
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    for f in files:
        run(f, dry=dry)
