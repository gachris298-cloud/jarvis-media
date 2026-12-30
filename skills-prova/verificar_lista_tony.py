#!/usr/bin/env python3
"""Tony: python3 verificar_lista_tony.py (sem rede, so stdlib).
Confere LISTA-TONY-85-TESTAVEL.json ao lado: 85 itens 1..85, placar
82/0/3, campos entrada/saida/criterio/como repetir em todos, sem
caminho local nem padrao de segredo. Nao aprova ninguem: so valida
que a lista e testavel/coerente. Placar so muda com a marca do Tony."""
import json, pathlib, re, sys
aqui = pathlib.Path(__file__).resolve().parent
dados = json.loads((aqui / "LISTA-TONY-85-TESTAVEL.json").read_text(encoding="utf-8"))
itens = dados["itens"]; falhas = []
def ok(cond, nome):
    print(("OK   " if cond else "FALHA") + " " + nome)
    if not cond: falhas.append(nome)
ok(len(itens) == 85 and [i["n"] for i in itens] == list(range(1, 86)), "85 itens numerados 1..85")
from collections import Counter
c = Counter(i["veredito_atual_conservador_jarvis"] for i in itens)
ok(c == {"PASSOU": 82, "SEM PROVA": 3}, f"placar atual 82/0/3 (obtido {dict(c)})")
ok([i["n"] for i in itens if i["veredito_atual_conservador_jarvis"] == "SEM PROVA"] == [71, 80, 83], "sem prova = Italo 71, Omar 80, Hugo 83")
ok(all(i["criterio"] and i["como_tony_repete_sem_disco_jarvis"] and i["testes"] and
       all(t["entrada_tarefa"] and t["saida_entrega_registrada"] and t["skill"] for t in i["testes"])
       for i in itens), "todo item tem entrada, saida, skill, criterio e como repetir")
texto = json.dumps(dados, ensure_ascii=False)
ok("~/workspace" not in texto and "/home/" not in texto, "sem caminho local do disco Jarvis")
ok(not re.search(r"t\.me/\+|joinchat|bot\d{6,}:[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|como_pensa", texto), "sem convite/token/como_pensa")
ok(all(i["tony_marca"] is None for i in itens), "tony_marca vazio (ninguem auto-aprovado)")
print("\nLista coerente/testavel. Isso NAO muda o placar: Tony marca item a item.")
sys.exit(1 if falhas else 0)
