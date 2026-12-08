#!/usr/bin/env bash
# Creates the Android UPLOAD key for MIMT (ca.mimt.app) and its base64 form for the GitHub secret
# ANDROID_UPLOAD_KEYSTORE_BASE64. Guide: docs/store/android-build.md. Run it on YOUR computer (JDK 17+ for keytool).
# Crée la clé de TÉLÉVERSEMENT Android de MIMT. À lancer sur VOTRE ordinateur; rien n'est écrit dans le dépôt.
#
#   bash apps/mobile/scripts/android/create-upload-keystore.sh [dossier]     (défaut : ~/mimt-keys)
#
# The password is typed here, never passed on the command line, never printed, never stored by this script.
set -euo pipefail

ALIAS="mimt-upload"
DIR="${1:-$HOME/mimt-keys}"
JKS="$DIR/mimt-upload.jks"

command -v keytool >/dev/null || { echo "keytool introuvable : installez un JDK 17 ou plus. / keytool not found: install JDK 17+." >&2; exit 1; }

# Refuse to write inside a git work tree: a key committed by mistake is a leaked key.
mkdir -p "$DIR"
if git -C "$DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Refus : $DIR est dans un dépôt git. Choisissez un dossier hors dépôt (ex. ~/mimt-keys). / Refusing: inside a git repository." >&2
  exit 1
fi
if [[ -e "$JKS" ]]; then
  echo "Refus : $JKS existe déjà (ne jamais écraser une clé). / Refusing: $JKS already exists." >&2
  exit 1
fi

read -r -s -p "Mot de passe de la clé (12 caractères ou plus) / Key password (12+ chars): " PASS; echo
read -r -s -p "Confirmez / Confirm: " PASS2; echo
[[ "$PASS" == "$PASS2" ]] || { echo "Les mots de passe diffèrent. / Passwords differ." >&2; exit 1; }
(( ${#PASS} >= 12 )) || { echo "Trop court (12 caractères minimum). / Too short (12 chars minimum)." >&2; exit 1; }

umask 077
# Password through an environment variable read by keytool (-storepass:env), so it never appears in the process list.
export MIMT_KEYSTORE_PASS="$PASS"
keytool -genkeypair -v \
  -keystore "$JKS" -storetype PKCS12 \
  -alias "$ALIAS" -keyalg RSA -keysize 4096 -validity 10950 \
  -storepass:env MIMT_KEYSTORE_PASS -keypass:env MIMT_KEYSTORE_PASS \
  -dname "CN=MIMT, O=GROUPE TAKATAK, L=Quebec, ST=QC, C=CA"

base64 -w0 "$JKS" > "$JKS.base64" 2>/dev/null || base64 -i "$JKS" | tr -d '\n' > "$JKS.base64"

cat <<MSG

Fait / Done.
  Clé / key        : $JKS   (sauvegardez-la hors ligne, avec le mot de passe, dans un gestionnaire de mots de passe)
  Pour GitHub      : $JKS.base64   (à coller dans le secret ANDROID_UPLOAD_KEYSTORE_BASE64, puis SUPPRIMER ce fichier)
  Alias            : $ALIAS   (secrets ANDROID_UPLOAD_KEY_ALIAS)
  Mot de passe     : celui que vous venez de taper (secrets ANDROID_UPLOAD_KEYSTORE_PASSWORD et ANDROID_UPLOAD_KEY_PASSWORD)
  Empreinte SHA-256 (à comparer avec Play Console › Intégrité de l'application) :
MSG
keytool -list -v -keystore "$JKS" -storepass:env MIMT_KEYSTORE_PASS -alias "$ALIAS" | grep -m1 'SHA256:' || true
unset MIMT_KEYSTORE_PASS PASS PASS2
