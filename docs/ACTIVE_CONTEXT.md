# 2026-12-14 · Windows desktop

Branch `codex/reading-backup-ux` starts from public main `f4679a0` (0.3.8). Local 0.3.6 work was ported as individual commits. The published installer may have different screens. Keep the existing 0.3.8 backup reactivation and reading progress fixes.

A branch `codex/reading-backup-ux` parte da main pública `f4679a0` (0.3.8). As mudanças locais da 0.3.6 foram integradas em commits separados. O instalador publicado pode ter telas diferentes. Preserve as correções de reativação do backup e de progresso da 0.3.8.

## Usage / Uso

Run `npm --prefix desktop run demo` for a loopback preview with fictional data. Start in Library. Kindle & backup shows the most recent copy and its contents. Check the result of a manual backup for restore verification. History import requires a separate review.

Use `npm --prefix desktop run demo` para a prévia local com dados fictícios. Comece em Biblioteca. Kindle e backup mostra a cópia mais recente e seu conteúdo. Confira o resultado do backup manual para saber se a restauração foi verificada. A importação de histórico exige revisão separada.

## Validation / Validação

622 pytest passes, three symlink skips and one physical-device exclusion. 99 Vitest and five Chromium tests passed. Ruff, mypy, ESLint, TypeScript and the production renderer benchmark passed. The Windows installer smoke test recorded for 0.3.6 does not establish package validation for this branch.

622 testes pytest aprovados, três testes de links simbólicos pulados e um teste físico excluído. Passaram 99 testes Vitest, cinco testes no Chromium, Ruff, mypy, ESLint, TypeScript e o benchmark da interface em produção. O teste do pacote Windows da 0.3.6 não valida o instalador desta branch.

[Performance / Desempenho](PERFORMANCE.md) · [Compatibility / Compatibilidade](COMPATIBILITY.md) · [Architecture](en/architecture.md) · [Arquitetura](architecture.md)
