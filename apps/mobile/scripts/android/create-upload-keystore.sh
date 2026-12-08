#!/usr/bin/env bash
# Creates the Android UPLOAD key for MIMT (ca.mimt.app) and its base64 form for the GitHub secret
# ANDROID_UPLOAD_KEYSTORE_BASE64. Guide: docs/store/android-build.md. Run it on YOUR computer (JDK 17+ for keytool).
# Crée la clé de TÉLÉVERSEMENT Android de MIMT. À lancer sur VOTRE ordinateur; rien n'est écrit dans le dépôt.
#
#   bash apps/mobile/scripts/android/create-upload-keystore.sh [dossier]     (défaut : ~/mimt-keys)
#
# The password is typed here, never passed on the command line, never printed, never stored by this script.
set -Eeuo pipefail

umask 077
ALIAS="mimt-upload"
DIR="${1:-$HOME/mimt-keys}"
JKS="$DIR/mimt-upload.jks"
created_key=0

command -v keytool >/dev/null || { echo "keytool introuvable : installez un JDK 17 ou plus. / keytool not found: install JDK 17+." >&2; exit 1; }
command -v base64 >/dev/null || { echo "base64 introuvable. / base64 not found." >&2; exit 1; }

# Refuse symlinked directories and Git work trees: a key committed by mistake is a leaked key.
[[ ! -L "$DIR" ]] || { echo "Refus : le dossier est un lien symbolique. / Refusing a symlinked directory." >&2; exit 1; }
if [[ -e "$DIR" ]]; then
  [[ -d "$DIR" ]] || { echo "Refus : le chemin n'est pas un dossier. / Refusing: path is not a directory." >&2; exit 1; }
  mode="$(stat -c '%a' "$DIR" 2>/dev/null || stat -f '%Lp' "$DIR" 2>/dev/null)" || {
    echo "Refus : impossible de vérifier les permissions du dossier. / Cannot verify directory permissions." >&2; exit 1;
  }
  [[ "${mode: -2}" == "00" ]] || {
    echo "Refus : dossier accessible au groupe/autres; utilisez un dossier privé en mode 700. / Directory is not private (need 700)." >&2; exit 1;
  }
else
  mkdir -p -m 700 "$DIR"
fi
if git -C "$DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Refus : $DIR est dans un dépôt git. Choisissez un dossier hors dépôt (ex. ~/mimt-keys). / Refusing: inside a git repository." >&2
  exit 1
fi
if [[ -e "$JKS" || -L "$JKS" || -e "$JKS.base64" || -L "$JKS.base64" ]]; then
  echo "Refus : la clé ou le fichier base64 existe déjà (ne jamais écraser). / Refusing to overwrite an existing key or base64 file." >&2
  exit 1
fi

cleanup() {
  unset MIMT_KEYSTORE_PASS PASS PASS2
  # keytool can leave a partial file if interrupted; remove only the file this invocation began creating.
  if [[ "$created_key" == "0" ]]; then rm -f -- "$JKS"; fi
}
trap cleanup EXIT

read -r -s -p "Mot de passe de la clé (12 caractères ou plus) / Key password (12+ chars): " PASS; echo
read -r -s -p "Confirmez / Confirm: " PASS2; echo
[[ "$PASS" == "$PASS2" ]] || { echo "Les mots de passe diffèrent. / Passwords differ." >&2; exit 1; }
(( ${#PASS} >= 12 )) || { echo "Trop court (12 caractères minimum). / Too short (12 chars minimum)." >&2; exit 1; }

# Password through an environment variable read by keytool (-storepass:env), never in argv or logs.
export MIMT_KEYSTORE_PASS="$PASS"
keytool -genkeypair \
  -keystore "$JKS" -storetype PKCS12 \
  -alias "$ALIAS" -keyalg RSA -keysize 4096 -validity 10950 \
  -storepass:env MIMT_KEYSTORE_PASS -keypass:env MIMT_KEYSTORE_PASS \
  -dname "CN=MIMT, O=GROUPE TAKATAK, L=Quebec, ST=QC, C=CA"
created_key=1
chmod 600 "$JKS"

# GNU base64 uses -w0; macOS/BSD base64 uses -i. Keep the secret file private either way.
if base64 -w0 "$JKS" > "$JKS.base64" 2>/dev/null; then
  :
else
  : > "$JKS.base64"
  base64 -i "$JKS" | tr -d '\n' > "$JKS.base64"
fi
chmod 600 "$JKS.base64"

cat <<MSG

Fait / Done.
  Clé / key        : $JKS   (sauvegardez-la hors ligne, avec le mot de passe, dans un gestionnaire de mots de passe)
  Pour GitHub      : $JKS.base64   (à coller dans le secret ANDROID_UPLOAD_KEYSTORE_BASE64, puis SUPPRIMER ce fichier)
  Alias            : $ALIAS   (secrets ANDROID_UPLOAD_KEY_ALIAS)
  Mot de passe     : celui que vous venez de taper (secrets ANDROID_UPLOAD_KEYSTORE_PASSWORD et ANDROID_UPLOAD_KEY_PASSWORD)
  Empreinte SHA-256 (à comparer avec Play Console › Intégrité de l'application) :
MSG
keytool -list -v -keystore "$JKS" -storepass:env MIMT_KEYSTORE_PASS -alias "$ALIAS" | grep -m1 'SHA256:' || true
