from pathlib import Path
import os

p=Path('android/app/build.gradle')
if not p.exists():
    raise SystemExit('android/app/build.gradle não encontrado; execute expo prebuild antes.')
required=['FORGEFIT_KEYSTORE_PATH','FORGEFIT_KEYSTORE_PASSWORD','FORGEFIT_KEY_ALIAS','FORGEFIT_KEY_PASSWORD']
missing=[x for x in required if not os.environ.get(x)]
if missing:
    raise SystemExit('Secrets de assinatura ausentes: '+', '.join(missing))
block=r'''

// FORGEFIT permanent release signing - injected by CI
android {
    signingConfigs {
        forgefitRelease {
            storeFile file(System.getenv("FORGEFIT_KEYSTORE_PATH"))
            storePassword System.getenv("FORGEFIT_KEYSTORE_PASSWORD")
            keyAlias System.getenv("FORGEFIT_KEY_ALIAS")
            keyPassword System.getenv("FORGEFIT_KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.forgefitRelease
        }
    }
}
'''
text=p.read_text()
if 'FORGEFIT permanent release signing' not in text:
    p.write_text(text+block)
print('Release signing configured without exposing secrets.')
