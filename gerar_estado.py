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
import json, os, sys, urllib.error, urllib.request
from datetime import datetime, timezone, timedelta

BRT = timezone(timedelta(hours=-3))
MOTOR = "https://chat-escritorio-bombom.bombomtrader10.workers.dev"
WORKFLOW_RAW = ("https://raw.githubusercontent.com/gachris298-cloud/"
                "jarvis-media/main/.github/workflows/estado-30min.yml")


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": "gerar-estado/1"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


def rotina_estado():
    """Workflow presente no repo != rotina provada; ausente = manual honesto."""
    try:
        req = urllib.request.Request(WORKFLOW_RAW, headers={"User-Agent": "gerar-estado/1"})
        with urllib.request.urlopen(req, timeout=15) as r:
            if r.status == 200:
                return {"workflow_no_repo": True,
                        "rotulo": "workflow presente; automatico so conta com commit de rodada conferido"}
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return {"workflow_no_repo": False,
                    "rotulo": "SEM rotina automatica: workflow ausente no repo (push 403 sem permissao Workflows do App); estado fresco e geracao manual provada"}
    except Exception:
        pass
    return {"workflow_no_repo": None, "rotulo": "sem dado da rotina nesta geracao"}


def main():
    caminho = sys.argv[1] if len(sys.argv) > 1 else "estado.json"
    with open(caminho, encoding="utf-8") as f:
        estado = json.load(f)

    health = baixar(MOTOR + "/health")
    eficacia = baixar(MOTOR + "/eficacia.json")
    if not health.get("ok") or not eficacia.get("heartbeat"):
        raise SystemExit("motor não respondeu direito; nada gravado")
    hb0 = eficacia["heartbeat"]
    if health.get("agentes") != 85 or hb0.get("total") != 85:
        raise SystemExit(f"motor divergente de 85 agentes ({health.get('agentes')}/{hb0.get('total')}); nada gravado")
    if not isinstance(hb0.get("trabalhando"), list) or len(hb0["trabalhando"]) > 85:
        raise SystemExit("heartbeat trabalhando invalido; nada gravado")
    if len(estado.get("agentes") or []) != 85:
        raise SystemExit("cadastro local divergente de 85 agentes; nada gravado")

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
    try:
        hb_em = datetime.fromisoformat(str(hb.get("ultima_execucao")).replace("Z", "+00:00"))
        idade_min = round((agora - hb_em).total_seconds() / 60)
    except Exception:
        idade_min = None
    estado["motor_ao_vivo"]["heartbeat_idade_min"] = idade_min
    if idade_min is None or idade_min < 0 or idade_min > 120:
        raise SystemExit(f"heartbeat velho/invalido ({idade_min} min); nada gravado, foto velha segue rotulada")
    # Placar skills uso real: distinto de eficacia 81,8%/75% e da barra industria.
    estado["skills_uso_real"] = {
        "passou": 82, "falhou": 0, "sem_prova": 3, "total": 85,
        "sem_prova_quem": ["Italo 71", "Omar 80", "Hugo 83"],
        "data": "2026-12-29",
        "fonte": "skills-prova/RETESTE-71-80-83.md + reteste_71_80_83.py (8/8 OK)",
        "nota": "nao auto-aprovado: so muda apos Tony fiscalizar; LISTA-TONY-85 e consolidacao historica 28/12 (60/11/14)",
    }
    estado["rotina_estado"] = rotina_estado()
    estado["gerado_em_brt"] = agora.isoformat(timespec="seconds")
    estado["atualizado_em"] = agora.isoformat(timespec="seconds")
    estado["nota"] = (
        f"Cadastro/foto local de {cadastro_em} (agentes e eficacia_resumo, "
        "não é dado de agora) + motor_ao_vivo lido do Worker nesta geração. "
        "Status animacao/cadastro nao prova trabalho; prova e heartbeat/"
        "entrega datada do motor. % sempre com cobertura."
    )
    tmp = caminho + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(estado, f, ensure_ascii=False, indent=1)
        f.write("\n")
    os.replace(tmp, caminho)
    print("estado regenerado", estado["gerado_em_brt"],
          "motor", health.get("versao"),
          "trabalhando", estado["motor_ao_vivo"]["trabalhando"],
          "/", hb.get("total"))


if __name__ == "__main__":
    main()
