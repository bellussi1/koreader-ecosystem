# Compatibility / Compatibilidade

| Area / Área | English | Português |
| --- | --- | --- |
| Windows x64 | Squirrel, ZIP and packaged IPC tested locally on the 0.3.6 baseline. Check CI for the 0.3.8 branch. Unsigned installer. Clean install, upgrade and uninstall pending. | Squirrel, ZIP e comunicação do pacote testados localmente na base 0.3.6. Consulte o CI para a branch 0.3.8. Sem assinatura. Instalação limpa, atualização e desinstalação pendentes. |
| Calibre | Installed CLI on PATH. Real commands tested against temporary libraries. Close Calibre before a backup or write. | CLI instalada no PATH. Comandos reais em bibliotecas temporárias. Feche o Calibre antes de gravar ou fazer backup. |
| KOReader / Kindle | Local parsing and SQLite replay tested with fixtures. Physical USB, disconnect recovery and plugin Wi-Fi sync pending. | Leitura local e reimportação SQLite testadas com dados sintéticos. USB físico, desconexão e sincronização Wi-Fi do plugin pendentes. |
| Hardcover | Simulated responses, cache and authentication failures. Live account and end-to-end reconciliation pending. | Respostas simuladas, cache e falhas de autenticação. Conta real e reconciliação completa pendentes. |
| Restic | Local encrypted backup and restore tested on synthetic data. External storage, independent remote restore and scheduled execution pending. | Backup criptografado e restauração local com dados sintéticos. Destino externo, restauração remota independente e execução agendada pendentes. |

## Device acceptance / Validação física

Use a spare device, a synthetic library and a test account. Verify a backup first. Connect over USB, check that exactly one reader is detected and send one uniquely named book. Compare its SHA-256 after read-back. Repeating the send must refuse overwrite. Disconnect during a read-only preview, reconnect and retry. Confirm an import twice and verify that event counts stay unchanged. Eject, read offline, reconnect over Wi-Fi and check the edition and progress on Hardcover. Keep the desktop closed during the Wi-Fi check.

Use um aparelho de teste, uma biblioteca sintética e uma conta de teste. Verifique o backup primeiro. Conecte por USB, confira se apenas um leitor foi detectado e envie um livro com nome exclusivo. Compare o SHA-256 da releitura. O segundo envio deve recusar sobrescrita. Desconecte durante uma prévia somente de leitura, reconecte e repita. Confirme a importação duas vezes e confira se a contagem de eventos permanece igual. Ejete, leia offline, reconecte por Wi-Fi e confira edição e progresso no Hardcover com o desktop fechado.

## Check a download / Conferir um download

Compare the output with the matching line in the release's `SHA256SUMS.txt` before opening a file. A checksum does not authenticate a publisher.

Compare o resultado com a linha correspondente no `SHA256SUMS.txt` da mesma versão antes de abrir o arquivo. O hash não autentica o publicador.

```powershell
Get-FileHash .\KOReaderEcosystem-Setup.exe -Algorithm SHA256
Get-FileHash .\KOReaderEcosystem-Windows-x64.zip -Algorithm SHA256
```
