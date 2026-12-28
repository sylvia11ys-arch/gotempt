/** Browser port of converter.py — same row rules for BSC classic + generic sections. */
(function (global) {
  const MONTHS = {
    jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
    jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
  };

  function dec(s) {
    if (s == null) return null;
    let t = String(s).trim().replace(/,/g, "").replace(/[£$€]/g, "");
    t = t.replace(/USD/g, "").replace(/GBP/g, "").replace(/\(/g, "-").replace(/\)/g, "").trim();
    if (!t || t === "-") return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }

  function fmt(d) {
    if (d == null) return "";
    return d.toFixed(2);
  }

  function guessBank(text) {
    const patterns = [
      ["Ally Bank", /\bAlly Bank\b/i],
      ["Bank of America", /\bBank of America\b/i],
      ["Capital One", /\bCapital One\b/i],
      ["Chase", /\bChase\b/i],
      ["Citibank", /\bCitibank\b/i],
      ["Navy Federal Credit Union", /\bNavy Federal\b/i],
      ["Payoneer", /\bPayoneer\b/i],
      ["PNC Bank", /\bPNC Bank\b|\bPNC\b/i],
      ["SoFi", /\bSoFi\b/i],
      ["TD Bank (US)", /\bTD Bank\b/i],
      ["Truist", /\bTruist\b/i],
      ["U.S. Bank", /\bU\.S\. Bank\b|\bUS Bank\b/i],
      ["Wells Fargo", /\bWells Fargo\b/i],
      ["Barclays", /\bBarclays\b/i],
      ["Halifax", /\bHalifax\b/i],
      ["HSBC UK", /\bHSBC UK\b|\bHSBC\b/i],
      ["Lloyds Bank", /\bLloyds Bank\b|\bLloyds\b/i],
      ["Monzo", /\bMonzo\b/i],
      ["Nationwide", /\bNationwide\b/i],
      ["NatWest", /\bNatWest\b/i],
      ["Revolut", /\bRevolut\b/i],
      ["Santander UK", /\bSantander\b/i],
      ["Starling Bank", /\bStarling\b/i],
      ["Wise", /\bWise\b/i],
    ];
    for (const [name, pat] of patterns) {
      if (pat.test(text)) return name;
    }
    return "Unknown";
  }

  function emptyResult(extra) {
    return Object.assign({
      bank_guess: "",
      currency: "",
      period: "",
      opening_balance: "",
      closing_balance: "",
      money_in_total: "",
      money_out_total: "",
      rows: [],
      text_extracted: false,
      layout: "",
      notes: [],
      reconcile_ok: null,
      reconcile_detail: "",
    }, extra || {});
  }

  function reconcile(result) {
    if (!result.rows.length) return [null, "No rows"];
    let opening = dec(result.opening_balance);
    let closing = dec(result.closing_balance);
    if (opening == null || closing == null) {
      const bals = result.rows.map((r) => dec(r.balance)).filter((x) => x != null);
      if (bals.length >= 2) {
        let okRun = true;
        let prev = null;
        for (const r of result.rows) {
          const bal = dec(r.balance);
          const inn = dec(r.money_in) || 0;
          const out = dec(r.money_out) || 0;
          if (prev != null && bal != null) {
            const expected = prev + inn - out;
            if (Math.abs(expected - bal) > 0.01) { okRun = false; break; }
          }
          if (bal != null) prev = bal;
        }
        return [okRun, okRun ? "Checked running balances only" : "Running balance mismatch"];
      }
      return [null, "Missing opening/closing balance"];
    }

    let computed = opening;
    for (const r of result.rows) {
      const inn = dec(r.money_in) || 0;
      const out = dec(r.money_out) || 0;
      computed = computed + inn - out;
      const bal = dec(r.balance);
      if (bal != null && Math.abs(bal - computed) > 0.01) {
        return [false, `Row ${r.date} ${r.description}: expected ${computed}, got ${bal}`];
      }
    }
    if (Math.abs(computed - closing) > 0.01) {
      return [false, `Closing mismatch: computed ${computed}, stated ${closing}`];
    }
    const sumIn = result.rows.reduce((a, r) => a + (dec(r.money_in) || 0), 0);
    const sumOut = result.rows.reduce((a, r) => a + (dec(r.money_out) || 0), 0);
    const statedIn = dec(result.money_in_total);
    const statedOut = dec(result.money_out_total);
    const parts = [`opening ${fmt(opening)} + in ${fmt(sumIn)} - out ${fmt(sumOut)} = ${fmt(computed)} (closing ${fmt(closing)})`];
    if (statedIn != null && Math.abs(statedIn - sumIn) > 0.01) {
      return [false, `Money-in total mismatch: rows ${sumIn} vs stated ${statedIn}`];
    }
    if (statedOut != null && Math.abs(statedOut - sumOut) > 0.01) {
      return [false, `Money-out total mismatch: rows ${sumOut} vs stated ${statedOut}`];
    }
    return [true, parts.join("; ")];
  }

  function parseBscLayout(text) {
    const result = emptyResult({ layout: "bsc-classic", text_extracted: true });
    result.bank_guess = guessBank(text);

    const cur = text.match(/\b(United States|United Kingdom)\s*\|\s*(USD|GBP)\b/);
    if (cur) result.currency = cur[2];

    const period = text.match(/(\d{2}\s+\w{3}\s*-\s*\d{2}\s+\w{3}\s+\d{4})/);
    if (period) result.period = period[1].trim();

    const summary = text.match(
      /OPENING BALANCE\s+MONEY IN\s+CLOSING BALANCE\s+((?:USD|GBP)\s*[\d,]+\.\d{2})\s+((?:USD|GBP)\s*[\d,]+\.\d{2})\s+((?:USD|GBP)\s*[\d,]+\.\d{2})/s
    );
    if (summary) {
      result.opening_balance = summary[1];
      result.money_in_total = summary[2];
      result.closing_balance = summary[3];
    } else {
      const block = text.match(
        /OPENING BALANCE[\s\S]{0,200}?((?:USD|GBP)\s*[\d,]+\.\d{2})\s+((?:USD|GBP)\s*[\d,]+\.\d{2})\s+((?:USD|GBP)\s*[\d,]+\.\d{2})/
      );
      if (block) {
        result.opening_balance = block[1];
        result.money_in_total = block[2];
        result.closing_balance = block[3];
      }
    }

    const yearM = (result.period || text).match(/(20\d{2})/);
    const year = yearM ? yearM[1] : "2026";

    const rowRe = /^\s*(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec))\s+(.+?)\s{2,}([-\d,]+\.\d{2}|-)\s+([-\d,]+\.\d{2}|-)\s+([-\d,]+\.\d{2})\s*$/gim;
    let m;
    while ((m = rowRe.exec(text)) !== null) {
      let [, dateRaw, desc, outS, inS, balS] = m;
      desc = desc.replace(/\s+/g, " ").trim();
      if (desc.toUpperCase().startsWith("TOTAL")) continue;
      const dm = dateRaw.match(/(\d{1,2})\s+(\w{3})/i);
      let dateNorm = dateRaw;
      if (dm) {
        const day = parseInt(dm[1], 10);
        const mon = MONTHS[dm[2].toLowerCase().slice(0, 3)];
        dateNorm = `${year}-${String(mon).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      }
      const outV = outS.trim() === "-" ? "" : outS.replace(/,/g, "");
      const inV = inS.trim() === "-" ? "" : inS.replace(/,/g, "");
      const balV = balS.replace(/,/g, "");
      result.rows.push({ date: dateNorm, description: desc, money_out: outV, money_in: inV, balance: balV });
    }

    const tot = text.match(/TOTAL ACTIVITY\s+([-\d,]+\.\d{2}|-)\s+([-\d,]+\.\d{2}|-)\s+([-\d,]+\.\d{2})/i);
    if (tot) {
      result.money_out_total = tot[1] !== "-" ? tot[1].replace(/,/g, "") : "";
      if (!result.money_in_total) {
        result.money_in_total = tot[2] !== "-" ? tot[2].replace(/,/g, "") : "";
      }
    }

    const [ok, detail] = reconcile(result);
    result.reconcile_ok = ok;
    result.reconcile_detail = detail;
    return result;
  }


  // Layouts with a DATE / DESCRIPTION / AMOUNT / BALANCE table where the amount is
  // signed (negative = debit) and dates are MM/DD or MM/DD/YY, often across pages.
  const AMT = "-?\\(?\\$?-?[\\d,]*\\d\\.\\d{2}\\)?-?";
  const SIGNED_ROW = new RegExp("^\\s*(\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?)\\s+(.+?)\\s+(" + AMT + ")\\s+(" + AMT + ")\\s*$");
  const MONTH_NAMES = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };

  function signedValue(s) {
    let t = String(s).trim();
    let neg = false;
    if (/^-/.test(t) || /-$/.test(t) || /^\(.*\)$/.test(t)) neg = true;
    const n = dec(t.replace(/^-|-$/g, ""));
    if (n == null) return null;
    return neg ? -Math.abs(n) : n;
  }

  function statementPeriod(text) {
    const m = text.match(/\b([A-Z][a-z]+)\s+(\d{1,2}),?\s+(20\d{2})\s*(?:through|to|thru|-|–)\s*([A-Z][a-z]+)\s+(\d{1,2}),?\s+(20\d{2})/);
    if (m && MONTH_NAMES[m[1].toLowerCase()] && MONTH_NAMES[m[4].toLowerCase()]) {
      return {
        startMonth: MONTH_NAMES[m[1].toLowerCase()], startYear: parseInt(m[3], 10),
        endMonth: MONTH_NAMES[m[4].toLowerCase()], endYear: parseInt(m[6], 10),
        label: m[0].replace(/\s+/g, " "),
      };
    }
    return null;
  }

  function yearFor(month, period, fallbackYear) {
    if (!period) return fallbackYear;
    if (period.startYear !== period.endYear && month >= period.startMonth) return period.startYear;
    if (period.startYear !== period.endYear) return period.endYear;
    return period.endYear;
  }

  function cleanDesc(s) {
    return String(s).replace(/\s+/g, " ").trim();
  }

  function isNoiseLine(line) {
    const t = line.trim();
    if (!t) return true;
    if (/^page\s+\d+\s+of\s+\d+$/i.test(t)) return true;
    if (/^\*?(end|nd)\*?transa/i.test(t)) return true;
    if (/^(transaction detail|date\s+description|\(continued\))/i.test(t)) return true;
    if (/^(beginning|ending)\s+balance/i.test(t)) return true;
    if (/^(account number)\b/i.test(t)) return true;
    if (/^(january|february|march|april|may|june|july|august|september|october|november|december)\b/i.test(t) && /\d{4}/.test(t)) return true;
    if (/^in case of errors/i.test(t)) return true;
    return false;
  }

  function parseSignedAmountBalanceLayout(text) {
    const lines = text.split(/\r?\n/);
    const matches = lines.map((l) => l.match(SIGNED_ROW));
    const count = matches.filter(Boolean).length;
    if (count < 1) return null;
    if (!/DATE\s+DESCRIPTION\s+AMOUNT\s+BALANCE/i.test(text)) return null;

    const result = emptyResult({ layout: "signed-amount-balance", text_extracted: true });
    result.bank_guess = guessBank(text);
    const period = statementPeriod(text);
    if (period) result.period = period.label;
    const yearM = text.match(/\b(20\d{2})\b/);
    const fallbackYear = yearM ? yearM[1] : "2026";
    if (/\$/.test(text)) result.currency = "USD";
    else if (/£/.test(text)) result.currency = "GBP";

    const begin = text.match(/Beginning Balance\s+\$?\s*([\d,]+\.\d{2})/i);
    const end = text.match(/Ending Balance\s+\$?\s*([\d,]+\.\d{2})/i);
    if (begin) result.opening_balance = begin[1].replace(/,/g, "");
    if (end) result.closing_balance = end[1].replace(/,/g, "");

    let inTable = false;
    let last = null;
    let pendingPrefix = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/DATE\s+DESCRIPTION\s+AMOUNT\s+BALANCE/i.test(line)) { inTable = true; last = null; pendingPrefix = []; continue; }
      if (/^\s*Ending Balance\b/i.test(line) || /IN CASE OF ERRORS/i.test(line) || /\*end\*transaction/i.test(line)) { inTable = false; last = null; pendingPrefix = []; continue; }
      if (!inTable) continue;
      const m = matches[i];
      if (m) {
        let [, dateRaw, desc, amtS, balS] = m;
        const parts = dateRaw.split("/");
        const mm = parseInt(parts[0], 10);
        const dd = parseInt(parts[1], 10);
        let yy;
        if (parts[2]) { yy = parseInt(parts[2], 10); if (yy < 100) yy += 2000; }
        else yy = yearFor(mm, period, fallbackYear);
        let d = cleanDesc(desc);
        if (pendingPrefix.length) { d = cleanDesc(pendingPrefix.join(" ") + " " + d); pendingPrefix = []; }
        const amt = signedValue(amtS);
        const bal = signedValue(balS);
        result.rows.push({
          date: yy + "-" + String(mm).padStart(2, "0") + "-" + String(dd).padStart(2, "0"),
          description: d,
          money_out: amt != null && amt < 0 ? Math.abs(amt).toFixed(2) : "",
          money_in: amt != null && amt >= 0 ? amt.toFixed(2) : "",
          balance: bal != null ? bal.toFixed(2) : "",
        });
        last = result.rows[result.rows.length - 1];
        continue;
      }
      if (isNoiseLine(line)) { pendingPrefix = []; continue; }
      const t = cleanDesc(line);
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      const nextIsRow = j < lines.length && !!matches[j];
      if (nextIsRow && /^\d/.test(t) && /[A-Za-z]/.test(t)) { pendingPrefix.push(t); last = null; continue; }
      if (last && t.length <= 80 && !/\d+\.\d{2}\s*$/.test(t)) {
        last.description = cleanDesc(last.description + " " + t);
      }
    }

    const [ok, detail] = reconcile(result);
    result.reconcile_ok = ok;
    result.reconcile_detail = detail;
    return result;
  }

  function fillSectionBalances(result, text) {
    const begin = text.match(/Beginning balance\s+\$?\s*([\d,]+\.\d{2})/i);
    const end = text.match(/Ending balance\s+\$?\s*([\d,]+\.\d{2})/i);
    if (begin) result.opening_balance = begin[1].replace(/,/g, "");
    if (end) result.closing_balance = end[1].replace(/,/g, "");
    if (!result.currency) {
      if (/\$/.test(text)) result.currency = "USD";
      else if (/£/.test(text)) result.currency = "GBP";
    }
    const period = statementPeriod(text);
    if (period && !result.period) result.period = period.label;
  }

  function parseGenericAmountLayout(text) {
    const result = emptyResult({ layout: "generic-sections", text_extracted: true });
    result.bank_guess = guessBank(text);
    const yearM = text.match(/(20\d{2})/);
    const year = yearM ? yearM[1] : "2026";
    const rowRe = /^(\d{2}\/\d{2}\/\d{2})\s+(.+?)\s+([\d,]+\.\d{2})\s*$/;
    let section = "unknown";
    for (const line of text.split(/\r?\n/)) {
      if (/deposits|credits|additions/i.test(line)) section = "in";
      else if (/withdrawals|debits|subtractions|checks|payments|fees/i.test(line)) section = "out";
      const m = line.trim().match(rowRe);
      if (!m) continue;
      let [, d, desc, amt] = m;
      desc = desc.replace(/\s+/g, " ").trim();
      if (/^total\b/i.test(desc)) continue;
      const [mm, dd, yy] = d.split("/");
      const yfull = parseInt(yy, 10) < 100 ? 2000 + parseInt(yy, 10) : parseInt(yy, 10);
      const dateNorm = `${yfull}-${mm}-${dd}`;
      const a = amt.replace(/,/g, "");
      if (section === "in") result.rows.push({ date: dateNorm, description: desc, money_out: "", money_in: a, balance: "" });
      else result.rows.push({ date: dateNorm, description: desc, money_out: a, money_in: "", balance: "" });
    }
    result.notes.push("Generic section parser; balances may be empty.");
    fillSectionBalances(result, text);
    if (result.rows.length && result.opening_balance && result.closing_balance) {
      const [ok, detail] = reconcile(result);
      result.reconcile_ok = ok;
      result.reconcile_detail = detail;
    } else if (result.rows.length) {
      result.reconcile_ok = null;
      result.reconcile_detail = "No running balance column in this layout";
    }
    return result;
  }

  function parseText(text) {
    if (!text || !String(text).trim()) {
      return emptyResult({ notes: ["No text extracted (empty or image-only PDF)"] });
    }
    if (/TRANSACTION ACTIVITY/i.test(text) && /DATE\s+DESCRIPTION[\s\S]*OUT[\s\S]*IN[\s\S]*BALANCE/i.test(text)) {
      return parseBscLayout(text);
    }
    const signed = parseSignedAmountBalanceLayout(text);
    if (signed && signed.rows.length) return signed;
    if (/\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec).+\d+\.\d{2}\s*$/im.test(text)) {
      const r = parseBscLayout(text);
      if (r.rows.length) return r;
    }
    const g = parseGenericAmountLayout(text);
    if (g.rows.length) return g;
    const r = parseBscLayout(text);
    if (!r.rows.length) {
      r.notes.push("Could not parse transaction rows from this layout");
      r.layout = "unparsed";
    }
    return r;
  }

  function rowsToCsv(rows) {
    const esc = (v) => {
      const s = String(v == null ? "" : v);
      if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    };
    const lines = ["date,description,money_out,money_in,balance"];
    for (const r of rows) {
      lines.push([r.date, r.description, r.money_out, r.money_in, r.balance].map(esc).join(","));
    }
    return lines.join("\r\n") + "\r\n";
  }

  global.StatementConverter = { parseText, rowsToCsv, guessBank, parseBscLayout };
})(typeof window !== "undefined" ? window : globalThis);
