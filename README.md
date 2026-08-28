# FORGEFIT Mobile

Aplicativo de força, corrida e performance. Esta é a base oficial do FORGEFIT 2.3.1 Stable.

## Objetivos da base 2.3 Stable
- Treinos de força e personalizados (academia/casa)
- Registro de séries, cargas, RIR, recordes e evolução
- Mini-vídeos locais com orientação de execução para os 20 exercícios
- Corrida com GPS, mapa, pace e voltas
- Integração BLE com Bettdow FB051 (serviços expostos pelo relógio)
- Persistência local versionada e migrações
- Conta e sincronização com Supabase quando configurado
- Atualizações OTA via expo-updates
- Telemetria técnica sem dados sensíveis
- CI com testes, typecheck, APK/AAB e pipeline de publicação

## Rodar localmente

```bash
npm ci
python3 scripts/generate_assets.py
npm run typecheck
npm test
npx expo start
```

O script de assets requer Python, Pillow e ffmpeg. Os vídeos gerados ficam em `assets/videos` e são incluídos no aplicativo para funcionar sem internet.
