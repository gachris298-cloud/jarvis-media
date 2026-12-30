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
import http.client, json, os, re, shutil, subprocess, sys, time, urllib.error, urllib.request
from datetime import datetime, timezone, timedelta

BRT = timezone(timedelta(hours=-3))
MOTOR = "https://chat-escritorio-bombom.bombomtrader10.workers.dev"
WORKFLOW_RAW = ("https://raw.githubusercontent.com/gachris298-cloud/"
                "jarvis-media/main/.github/workflows/estado-30min.yml")


def baixar(url):
    # /eficacia.json e grande e a rede corta a leitura as vezes
    # (IncompleteRead provado 30/12): tenta de novo, falha so no fim.
    ultimo = None
    for tentativa in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "gerar-estado/1"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode())
        except (http.client.IncompleteRead, urllib.error.URLError, TimeoutError) as e:
            ultimo = e
            if tentativa < 2:
                time.sleep(2)
    # Rede local corta o urllib no arquivo grande; curl baixa inteiro
    # (provado 30/12: 3/3). Sem curl, o erro original sobe.
    if shutil.which("curl"):
        r = subprocess.run(["curl", "-fsS", "--max-time", "30", url],
                           capture_output=True, timeout=40)
        if r.returncode == 0:
            return json.loads(r.stdout.decode())
        ultimo = RuntimeError("curl falhou: " + r.stderr.decode()[:200])
    raise ultimo


def rotina_estado():
    """Workflow presente no repo != rotina provada; ausente = manual honesto.
    1 retry: erro transitório não apaga o que já se sabe (vira sem dado só
    depois de 2 falhas)."""
    for _ in range(2):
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


SEGREDO_RE = re.compile(
    r"t\.me/\+[A-Za-z0-9_-]{8,}"          # convite privado Telegram
    r"|ghp_[A-Za-z0-9]{20,}"              # token GitHub clássico
    r"|github_pat_[A-Za-z0-9_]{20,}"      # token GitHub fine-grained
    r"|\b\d{8,}:[A-Za-z0-9_-]{30,}\b")   # token de bot Telegram


def varrer_segredos(estado):
    """Público nunca leva segredo/convite/como_pensa real. Se o cadastro
    ganhar um desses campos, a rotina FALHA e nada é gravado/commitado —
    foto velha rotulada é melhor que vazamento novo."""
    for agente in estado.get("agentes") or []:
        cp = agente.get("como_pensa")
        if cp not in (None, "", "removido"):
            raise SystemExit("como_pensa real no cadastro; nada gravado")
    if SEGREDO_RE.search(json.dumps(estado, ensure_ascii=False)):
        raise SystemExit("padrao de segredo/convite no estado; nada gravado")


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
    # Placar de skills: o gerador so preserva o que esta no estado.json; muda apenas com a marca do Tony.
    rotina = rotina_estado()
    if rotina["workflow_no_repo"] is None:
        # Checagem inconclusiva (ex.: raw timeout): não apaga o último
        # conhecido — declara sem dado agora + último valor com a data dele.
        anterior = estado.get("rotina_estado") or {}
        if anterior.get("workflow_no_repo") is not None:
            rotina = {
                "workflow_no_repo": anterior["workflow_no_repo"],
                "rotulo": ("sem dado da rotina nesta geracao (checagem falhou); "
                           f"ultimo conhecido em {estado.get('gerado_em_brt')}: "
                           f"workflow_no_repo={str(anterior['workflow_no_repo']).lower()} "
                           "— SEM rotina automatica provada, geracao manual"),
            }
    estado["rotina_estado"] = rotina
    estado["gerado_em_brt"] = agora.isoformat(timespec="seconds")
    estado["atualizado_em"] = agora.isoformat(timespec="seconds")
    estado["nota"] = (
        f"Cadastro/foto local de {cadastro_em} (agentes e eficacia_resumo, "
        "não é dado de agora) + motor_ao_vivo lido do Worker nesta geração. "
        "Status animacao/cadastro nao prova trabalho; prova e heartbeat/"
        "entrega datada do motor. % sempre com cobertura."
    )
    varrer_segredos(estado)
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
