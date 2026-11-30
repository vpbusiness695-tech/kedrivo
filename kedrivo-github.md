# Kedrivo: provoz přes GitHub (doplněk ke kedrivo.md)

## Rozhodnutí
- Kedrivo neběží na vlastním hardwaru. **Každých 10 minut** ho spouští **GitHub Actions**.
- Dashboard je statická webová stránka na **GitHub Pages** a otevírá se v prohlížeči na tabletu, kde je přidaná na plochu jako appka.
- Upozornění chodí přes **Telegram** (interaktivní bot) a **e-mail** (Brevo API; Gmail SMTP Google ze serverů GitHubu blokuje).
- Na VPS nebo Raspberry Pi se přechází až ve chvíli, kdy tohle přestane stačit. Kód se kvůli tomu nepřepisuje.

## Jak to funguje
1. **Každých 10 minut** (cron `*/10 * * * *`, `concurrency` zajistí, že se běhy nepřekrývají):
   - načte nové zprávy pro bota (`getUpdates`, offset v `data/bot.json`),
   - stáhne zprávy z 20+ zdrojů a spočítá sentiment (slovník; jazykový model zatím vypnutý),
   - stáhne aktuální ceny jedním hromadným dotazem na CoinGecko (historické řady jen jednou za hodinu),
   - načte Fear & Greed (hodinově), likvidace a funding z OKX a makro kalendář,
   - spočítá rizika a limity, vyhodnotí papírové obchody, mé obchody a odmítnuté návrhy,
   - odpoví na příkazy bota, pošle 🚨 alerty (každý jen jednou, evidence v `data/odeslane.json`) a souhrny,
   - uloží výsledky jako JSON do `data/`, vygeneruje dashboard do `docs/` a obojí commitne.
2. **Při selhání** krok `if: failure()` spustí `scripts/selhani.py` (jen standardní knihovna Pythonu): započítá selhání do `data/zdravi.json` a po 3 selháních v řadě pošle „Kedrivo nefunguje“ na Telegram i e-mail. Data se ukládají i po selhání (`if: always()`).
3. **GitHub Pages** zveřejní obsah `docs/`.
4. **Na tabletu** se otevře dashboard a v prohlížeči se zvolí „Přidat na plochu“.

## Struktura repozitáře
```
kedrivo/
├─ .github/workflows/hourly.yml   # plán spouštění (každých 10 min)
├─ kedrivo/
│  ├─ __main__.py    # jeden běh: pořadí kroků, plánování souhrnů
│  ├─ config.py      # všechny parametry (limity, prahy, časy)
│  ├─ news.py        # sběr zpráv
│  ├─ sentiment.py   # slovník (+ místo pro LLM)
│  ├─ prices.py      # ceny (CoinGecko)
│  ├─ market_extra.py# Fear & Greed, likvidace a funding (OKX)
│  ├─ macro.py       # makro kalendář (ForexFactory + ruční)
│  ├─ risk.py        # skóre rizika a limity
│  ├─ signals.py     # kandidáti, skóre kvality, návrhy
│  ├─ trades.py      # papírové, moje a odmítnuté obchody, cíl 1/2, break-even
│  ├─ alarms.py      # cenové alarmy
│  ├─ bot.py         # Telegram bot: příkazy a tlačítka
│  ├─ reports.py     # texty zpráv, ranní přehled, týdenní report
│  ├─ notify.py      # Telegram + e-mail, „jen jednou“
│  ├─ health.py      # hlídač funkčnosti
│  ├─ dashboard.py   # generuje docs/
│  └─ web/           # šablony dashboardu
├─ scripts/selhani.py  # hlášení výpadku z workflow
├─ data/             # stav a historie (JSON, CSV deníky)
├─ docs/             # dashboard pro GitHub Pages
└─ requirements.txt
```

## Workflow
Viz `.github/workflows/hourly.yml`: checkout → Python 3.12 → `pip install` → `python -m kedrivo` → při selhání `python scripts/selhani.py` → vždy commit `data/` a `docs/`.

## Tajné klíče
API klíče a token Telegramu se **nikdy nepíšou do kódu**. Ukládají se v repozitáři do Settings → Secrets and variables → Actions. Tam jsou v bezpečí i ve veřejném repozitáři.

| Secret | K čemu |
|---|---|
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | bot Kedrivo (bot odpovídá jen na tento chat) |
| `BREVO_API_KEY` | klíč k Brevo API – přes něj chodí e-maily (Gmail SMTP je ze serverů GitHub Actions blokovaný) |
| `SMTP_USER` | adresa odesílatele (musí být v Brevu ověřená jako sender) |
| `SMTP_PASSWORD` | heslo aplikace Google – jen záloha pro běh mimo GitHub (např. na vlastním PC) |
| `EMAIL_TO` | kam e-maily chodí |
| `COINGECKO_API_KEY` | volitelné, bezplatný demo klíč – méně odmítnutých dotazů |

## Veřejný, nebo soukromý repozitář?
| | Veřejný | Soukromý |
|---|---|---|
| Minuty Actions | neomezeně zdarma | omezený měsíční limit zdarma, 10minutové běhy se do něj nevejdou |
| GitHub Pages | zdarma | jen s placeným účtem |
| Kdo vidí data | kdokoli (papírové obchody, signály) | jen ty |

**Volba pro start:** veřejný repozitář, protože obchody jsou jen papírové a klíče jsou v Secrets. Pokud mají být data soukromá, použije se soukromý repozitář a dashboard se hostí zdarma na Cloudflare Pages.

## Omezení, se kterými počítat
- Plánované běhy na GitHubu se můžou zpozdit o několik minut (výjimečně je GitHub i vynechá – Kedrivo pak upozorní na mezeru delší než 45 min). Odpověď bota proto přijde do ~10 minut; na reakci v řádu sekund to stavěné není.
- Gmail SMTP z GitHub Actions nefunguje (Google utne přihlášení i se špatným heslem), proto e-mail jde přes Brevo API. Test: Actions → Kedrivo → Run workflow → zaškrtnout „test_email“.
- Každý běh commitne data, takže repozitář pomalu roste (desítky MB měsíčně). Jednou za čas jde historii `data/` a `docs/` zkrátit.
- GitHub vypíná plánované workflow v repozitáři, ve kterém 60 dní neproběhla žádná aktivita. Hodinové commity dat by tomu měly předejít.
- Každý běh začíná „načisto“, takže všechno, co si má Kedrivo pamatovat (otevřené papírové obchody, historie), musí být uložené v `data/`.

## Spouštění přes cron-job.org
Plánované běhy GitHubu (`schedule`) se můžou zpožďovat nebo se u nového repozitáře dlouho nerozjedou. Proto Kedrivo každých 10 minut spouští také služba **cron-job.org** přes GitHub API:
- URL: `https://api.github.com/repos/vpbusiness695-tech/kedrivo/actions/workflows/hourly.yml/dispatches`, metoda `POST`, tělo `{"ref":"main"}`
- hlavičky: `Authorization: Bearer <token>`, `Accept: application/vnd.github+json`, `X-GitHub-Api-Version: 2022-11-28`
- token: fine-grained personal access token jen pro repozitář `kedrivo`, oprávnění **Actions: Read and write**
- odpověď `204` = běh spuštěn.

Když se sejde běh z cron-job.org s plánem GitHubu, druhý z nich se přeskočí (běh do 6 minut po předchozím úspěšném se nespustí; vynutit jde proměnnou `KEDRIVO_FORCE=1`).

## Postup zprovoznění
1. Založit účet na github.com a repozitář `kedrivo`.
2. V Telegramu vytvořit bota přes @BotFather a uložit token a chat ID do Secrets.
3. V Claude Code nechat podle kedrivo.md a tohoto souboru vygenerovat kód.
4. V Settings → Pages nastavit zdroj na branch `main`, složku `/docs`.
5. V záložce Actions spustit workflow ručně a ověřit, že dorazí zpráva na Telegram a dashboard se načte.
6. Na tabletu otevřít dashboard a přidat ho na plochu.
