#!/usr/bin/env python3
"""Regenera estado.json: cadastro (foto, preservado) + retrato do motor ao vivo.

Honesto por desenho:
- `agentes` e `eficacia_resumo` são cadastro/foto local: preservados como estão,
  com a data original em `cadastro_gerado_em_brt`. Nunca fingem ser de agora.
- `motor_ao_vivo` é retrato novo a cada rodada: /health + /eficacia.json públicos
  do Worker (sem segredo, sem código). Se o motor não responder, o script FALHA
  e não grava nada — foto velha continua rotulada velha, nunca maquiada de nova.
- `gerado_em_brt`/`atualizado_em` = hora desta geração (o arquivo é novo);
  a idade do cadastro continua visível em `cadastro_gerado_em_brt` e na `nota`.

Uso: python3 gerar_estado.py [estado.json]   (padrão: ./estado.json)
"""
import json, sys, urllib.request
from datetime import datetime, timezone, timedelta

BRT = timezone(timedelta(hours=-3))
MOTOR = "https://chat-escritorio-bombom.bombomtrader10.workers.dev"


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": "gerar-estado/1"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


def main():
    caminho = sys.argv[1] if len(sys.argv) > 1 else "estado.json"
    with open(caminho, encoding="utf-8") as f:
        estado = json.load(f)

    health = baixar(MOTOR + "/health")
    eficacia = baixar(MOTOR + "/eficacia.json")
    if not health.get("ok") or not eficacia.get("heartbeat"):
        raise SystemExit("motor não respondeu direito; nada gravado")

    agora = datetime.now(BRT)
    cadastro_em = estado.get("cadastro_gerado_em_brt") or estado.get("gerado_em_brt")
    hb = eficacia["heartbeat"]
    estado["cadastro_gerado_em_brt"] = cadastro_em
    estado["motor_ao_vivo"] = {
        "lido_em_brt": agora.isoformat(timespec="seconds"),
        "versao": health.get("versao"),
        "agentes": health.get("agentes"),
        "configurado": health.get("configurado"),
        "heartbeat_ultima_execucao": hb.get("ultima_execucao"),
        "trabalhando": len(hb.get("trabalhando") or []),
        "ociosos": hb.get("ociosos"),
        "total": hb.get("total"),
        "eficacia_geral": eficacia.get("geral"),
        "eficacia_rotulo": eficacia.get("geral_rotulo"),
        "cobertura_pct": eficacia.get("cobertura_pct"),
        "cliques": (eficacia.get("alcance") or {}).get("cliques"),
        "views": (eficacia.get("alcance") or {}).get("views"),
        "tarefas": eficacia.get("tarefas"),
        # barra da indústria (cobertura de prova na janela, não venda):
        # retrato p/ a foto não perder o que a tela lê ao vivo de /eficacia.json
        "industria": eficacia.get("industria") if isinstance(eficacia.get("industria"), dict) else None,
    }
    estado["gerado_em_brt"] = agora.isoformat(timespec="seconds")
    estado["atualizado_em"] = agora.isoformat(timespec="seconds")
    estado["nota"] = (
        f"Cadastro/foto local de {cadastro_em} (agentes e eficacia_resumo, "
        "não é dado de agora) + motor_ao_vivo lido do Worker nesta geração. "
        "Status animacao/cadastro nao prova trabalho; prova e heartbeat/"
        "entrega datada do motor. % sempre com cobertura."
    )
    with open(caminho, "w", encoding="utf-8") as f:
        json.dump(estado, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("estado regenerado", estado["gerado_em_brt"],
          "motor", health.get("versao"),
          "trabalhando", estado["motor_ao_vivo"]["trabalhando"],
          "/", hb.get("total"))


if __name__ == "__main__":
    main()
