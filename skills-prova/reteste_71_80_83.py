#!/usr/bin/env python3
"""Reteste testável Ítalo 71 / Omar 80 / Hugo 83 (29/12/2026, lista40 frente A).

Tony: rode `python3 reteste_71_80_83.py` (só biblioteca padrão, sem rede).
PASSOU aqui = a correção aplicada local cumpre o critério. NÃO muda o placar
82 passou / 0 falhou / 3 sem prova sozinho: só vira PASSOU no placar depois
que o Tony fiscalizar e marcar. Nada aqui publica, edita post ou gera arte.
"""
import re
import sys

falhas = []


def ok(cond, nome, extra=""):
    print(("OK   " if cond else "FALHA") + f" {nome}" + (f" :: {extra}" if extra else ""))
    if not cond:
        falhas.append(nome)


def palavras(texto):
    return len(re.findall(r"[A-Za-zÀ-ÿ0-9]+", texto))


# Ítalo 71 — regra p/ reuso (post publicado intacto, conta restrita não forçar)
italo = ("#publi — produto próprio Happy Nation. Educação, sem sinal, "
         "risco alto. VIP R$30,89/mês total, com taxa incluída.")
ok("#publi" in italo, "Ítalo 71 divulgação comercial explícita (#publi)")
ok("R$30,89" in italo and "total" in italo, "Ítalo 71 preço total vigente R$30,89")
ok("20,89" not in italo, "Ítalo 71 sem preço fundadores vencido R$20,89")
ok(all(k in italo for k in ("Educação", "sem sinal", "risco")),
   "Ítalo 71 educação/sem sinal/risco presentes")

# Omar 80 — fala curta do storyboard (critério <=14 palavras, sem promessa)
omar = "Família, olha esse print. Calma: print não é promessa!"
n = palavras(omar)
ok(n <= 14, "Omar 80 fala <=14 palavras", f"{n} palavras")
ok(not re.search(r"dez mil|10 mil|VIP|vagas acabam", omar, re.I),
   "Omar 80 sem promessa implícita (dez mil/VIP/urgência)")

# Hugo 83 — título da capa (critério 3 palavras, sem promessa)
hugo = "PRINT NÃO PROMETE"
n = palavras(hugo)
ok(n == 3, "Hugo 83 capa em 3 palavras", f"{n} palavras")
ok(not re.search(r"dez mil|10 mil", hugo, re.I), "Hugo 83 sem promessa na capa")

print("\nPlacar segue 82/0/3 até o Tony fiscalizar e marcar (não auto-aprovado).")
sys.exit(1 if falhas else 0)
