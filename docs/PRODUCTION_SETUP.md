# FORGEFIT 2.3.1 Stable — Produção

## 1. Supabase
1. Crie/abra o projeto FORGEFIT no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Copie Project URL e anon public key.
4. Cadastre no GitHub Actions Secrets:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Nunca use `service_role` dentro do aplicativo.

## 2. Assinatura Android permanente
Gere uma única keystore e guarde-a em local seguro. Cadastre os Secrets:
- `FORGEFIT_KEYSTORE_B64`: arquivo keystore codificado em base64
- `FORGEFIT_KEYSTORE_PASSWORD`
- `FORGEFIT_KEY_ALIAS`
- `FORGEFIT_KEY_PASSWORD`

A chave privada não deve ser commitada no repositório público.

## 3. Google Play
Crie o app com package `com.eletrofix.forgefit`, gere uma Service Account com permissão de release e salve o JSON inteiro no Secret:
- `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`

Depois execute o workflow `FORGEFIT Release Google Play`. Ele publica na faixa `internal`.

## 4. OTA
O binário 2.3.1 usa runtime `forgefit-2.3.1-stable-1` e endpoint:
`https://forgefit-ota-eletrofixse-3219.vercel.app/api/manifest`

Mudanças OTA só podem usar módulos nativos já existentes na base 2.3.1. Mudança de SDK, nova permissão ou nova biblioteca nativa exige novo runtime e novo APK/AAB.

O workflow `FORGEFIT Export OTA` gera o pacote compatível para publicação no servidor OTA.

## 5. Telemetria
O app envia apenas falhas técnicas quando o usuário deixa a opção ativada. O endpoint não deve receber rotas GPS, medidas, e-mails, senhas ou conteúdo de treino.

## 6. Política de versão
- JavaScript/UI sem mudança nativa: OTA mantendo `forgefit-2.3.1-stable-1`.
- Mudança nativa: aumentar `android.versionCode`, versão do app e `runtimeVersion`.

## 7. Critérios de release
Antes de publicar:
- CI verde
- TypeScript sem erro
- testes unitários verdes
- APK instalado e aberto em Android real
- corrida testada com GPS
- Bluetooth testado com o FB051 real
- login/sync testados com projeto Supabase real
- OTA testado em um APK 2.3.1 já instalado
