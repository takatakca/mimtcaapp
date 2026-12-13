"""Public guest inventory using the unchanged test APK and a new Android device."""
import importlib.util
import time
import xml.etree.ElementTree as ET

spec = importlib.util.spec_from_file_location('main_smoke', 'scripts/smoke/android-welcome.py')
ui = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ui)

def tree():
    path = "/sdcard/mimt-ui.xml"
    ui.adb("shell", "uiautomator", "dump", path)
    root = ET.fromstring(ui.adb("exec-out", "cat", path))
    return [n for n in root.iter("node") if n.get("package") == ui.PACKAGE]

def type_code(value):
    assert value in ('51','999','438')
    fields = [n for n in tree() if n.get("class") == "android.widget.EditText"]
    assert len(fields) == 1 and fields[0].get('text','') in ('','514')
    ui.press(fields[0])
    time.sleep(2)
    assert any(n.get("class")=="android.widget.EditText" and n.get("focused")=="true" for n in tree())
    for i,digit in enumerate(value):
        ui.adb("shell", "input", "keyevent", "KEYCODE_"+digit)
        time.sleep(.55)
        assert any(n.get("class")=="android.widget.EditText" and n.get("text")==value[:i+1]
                   for n in tree()), "Typed prefix not retained at position "+str(i+1)

def verify():
    ui.OUTPUT.mkdir(exist_ok=True)
    label,_=ui.locate(ui.START.values())
    if label==ui.START['en']:
        ui.tap("Français")
        ui.locate([ui.START['fr']])
    ui.tap(ui.FIND['fr'])
    ui.locate(["4 3 8"])
    ui.capture('shortcuts')
    for code,expected in (('51','Complétez les trois chiffres.'),('999','Cet indicatif canadien n’est pas offert. Choisissez un autre indicatif.')):
        type_code(code)
        ui.locate([expected])
        assert not any("Numéros disponibles ·" in n.get(k,'') for n in tree() for k in ('text','content-desc'))
        ui.capture('invalid-'+code)
        print("PASS native invalid area code",code)
        _,change=ui.locate(["Changer d’indicatif"],scroll=True)
        ui.press(change)
        ui.locate(["4 3 8"])
    type_code('438')
    ui.locate(["Numéros disponibles · 438"])
    for i in range(12):
        nodes = tree()
        labels = {n.get(k,'') for n in nodes for k in ('text','content-desc')}
        codes = [m[1] for v in labels if (m:=ui.re.fullmatch(r"(?:\()?([2-9]\d{2})\)?[ \u00a0-][2-9]\d{2}[- ]\d{4}",v))]
        if codes or any(v.startswith(("Impossible de vérifier","Aucun numéro disponible")) for v in labels):
            break
        time.sleep(1)
    ui.capture('inventory-438')
    assert codes and set(codes)=={'438'},'Expected visible public numbers, all in 438'
    assert "Aperçu seulement. Les numéros peuvent changer et ne sont pas réservés." in labels
    print("PASS native guest inventory 438, visible matches:",len(codes),"preview only")
    assert ui.adb("shell","pidof",ui.PACKAGE).strip()

if __name__=='__main__':
    try:
        verify()
    except Exception:
        ui.capture('failure')
        raise
