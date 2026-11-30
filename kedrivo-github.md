# Kedrivo: provoz přes GitHub (doplněk ke kedrivo.md)

## Rozhodnutí
- Kedrivo neběží na vlastním hardwaru. Každou hodinu ho spouští **GitHub Actions**.
- Dashboard je statická webová stránka na **GitHub Pages** a otevírá se v prohlížeči na tabletu, kde je přidaná na plochu jako appka.
- Upozornění chodí přes **Telegram** (záložní souhrn e-mailem), jak bylo dohodnuto.
- Na VPS nebo Raspberry Pi se přechází až ve chvíli, kdy tohle přestane stačit. Kód se kvůli tomu nepřepisuje.

## Jak to funguje
1. **Každou hodinu** (cron `7 * * * *`, tedy v 7. minutě, protože v celou hodinu bývá GitHub přetížený a spouští se pozdě):
   - stáhne zprávy z 20–25 zdrojů (RSS/API),
   - spočítá sentiment: vrstva 1 je slovník klíčových slov u všech článků, vrstva 2 je jazykový model přes API jen u vybraných,
   - stáhne ceny BTC/ETH/SOL/XRP/BNB,
   - spočítá rizika a limity účtu (kapitál 2000, riziko 1 % na obchod),
   - vyhodnotí papírové obchody (jen BTC/ETH),
   - pošle zprávu na Telegram: hodinový souhrn, při silném signálu okamžitý alert s grafem,
   - uloží výsledky jako JSON do složky `data/` a commitne je do repozitáře,
   - vygeneruje dashboard do složky `docs/`.
2. **GitHub Pages** zveřejní obsah `docs/`, takže dashboard je hned aktuální.
3. **Na tabletu** se otevře odkaz na dashboard a v prohlížeči se zvolí „Přidat na plochu“.

## Struktura repozitáře
```
kedrivo/
├─ .github/workflows/hourly.yml   # plán spouštění
├─ kedrivo/
│  ├─ news.py        # sběr zpráv
│  ├─ sentiment.py   # slovník + LLM
│  ├─ prices.py      # ceny kryptoměn
│  ├─ risk.py        # výpočty rizik a limitů
│  ├─ paper.py       # papírové obchodování BTC/ETH
│  ├─ notify.py      # Telegram + e-mail
│  └─ dashboard.py   # generuje docs/
├─ data/             # historie (JSON), commitovaná každou hodinu
├─ docs/             # dashboard pro GitHub Pages
│  ├─ index.html     # mind map investic
│  ├─ charts.html    # grafy rok/měsíc/týden/hodina
│  └─ risk.html      # stránka s výpočty rizik
└─ requirements.txt
```

## Workflow (.github/workflows/hourly.yml)
```yaml
name: Kedrivo hourly
on:
  schedule:
    - cron: "7 * * * *"
  workflow_dispatch: {}        # ruční spuštění tlačítkem
permissions:
  contents: write
jobs:
  run:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip
      - run: pip install -r requirements.txt
      - run: python -m kedrivo
        env:
          TELEGRAM_BOT_TOKEN: ${{ secrets.TELEGRAM_BOT_TOKEN }}
          TELEGRAM_CHAT_ID:   ${{ secrets.TELEGRAM_CHAT_ID }}
          LLM_API_KEY:        ${{ secrets.LLM_API_KEY }}
      - name: Uložit data a dashboard
        run: |
          git config user.name "kedrivo-bot"
          git config user.email "kedrivo-bot@users.noreply.github.com"
          git add data docs
          git diff --cached --quiet || git commit -m "Kedrivo $(date -u +%F\ %H:%M)"
          git push
```

## Tajné klíče
API klíče a token Telegramu se **nikdy nepíšou do kódu**. Ukládají se v repozitáři do Settings → Secrets and variables → Actions. Tam jsou v bezpečí i ve veřejném repozitáři.

## Veřejný, nebo soukromý repozitář?
| | Veřejný | Soukromý |
|---|---|---|
| Minuty Actions | neomezeně zdarma | omezený měsíční limit zdarma, hodinové běhy se do něj vejdou jen tak tak |
| GitHub Pages | zdarma | jen s placeným účtem |
| Kdo vidí data | kdokoli (papírové obchody, signály) | jen ty |

**Volba pro start:** veřejný repozitář, protože obchody jsou jen papírové a klíče jsou v Secrets. Pokud mají být data soukromá, použije se soukromý repozitář a dashboard se hostí zdarma na Cloudflare Pages.

## Omezení, se kterými počítat
- Plánované běhy na GitHubu se můžou zpozdit o několik minut. Na hodinové skenování to nevadí, na reakci v řádu sekund to stavěné není.
- GitHub vypíná plánované workflow v repozitáři, ve kterém 60 dní neproběhla žádná aktivita. Hodinové commity dat by tomu měly předejít.
- Každý běh začíná „načisto“, takže všechno, co si má Kedrivo pamatovat (otevřené papírové obchody, historie), musí být uložené v `data/`.

## Postup zprovoznění
1. Založit účet na github.com a repozitář `kedrivo`.
2. V Telegramu vytvořit bota přes @BotFather a uložit token a chat ID do Secrets.
3. V Claude Code nechat podle kedrivo.md a tohoto souboru vygenerovat kód.
4. V Settings → Pages nastavit zdroj na branch `main`, složku `/docs`.
5. V záložce Actions spustit workflow ručně a ověřit, že dorazí zpráva na Telegram a dashboard se načte.
6. Na tabletu otevřít dashboard a přidat ho na plochu.
