"""Voz grátis Kokoro (português do Brasil) para o OpenMontage. SPDX-License-Identifier: AGPL-3.0-or-later
Encaixe para tools/audio/ do OpenMontage; chama a skill voz-gratis deste projeto."""
from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

from tools.base_tool import (BaseTool, Determinism, ExecutionMode, ResourceProfile, RetryPolicy, ToolResult,
                             ToolRuntime, ToolStability, ToolStatus, ToolTier)

FALAR = Path(__file__).resolve().parents[3] / ".claude/skills/voz-gratis/scripts/falar.py"
CACHE = Path(os.environ.get("KOKORO_VOZ_DIR", Path.home() / ".cache/kokoro-voz"))
VOZES = ["galocha", "dora", "alex", "santa"]


class KokoroTTS(BaseTool):
    name = "kokoro_tts"
    version = "0.1.0"
    tier = ToolTier.VOICE
    capability = "tts"
    provider = "kokoro"
    stability = ToolStability.EXPERIMENTAL
    execution_mode = ExecutionMode.SYNC
    determinism = Determinism.DETERMINISTIC
    runtime = ToolRuntime.LOCAL
    dependencies: list[str] = []
    install_instructions = "bash .claude/skills/voz-gratis/scripts/instalar.sh"
    capabilities = ["text_to_speech", "offline_generation"]
    supports = {"voice_cloning": False, "multilingual": False, "offline": True, "native_audio": True}
    best_for = ["free Brazilian Portuguese narration", "Galocha character voice"]
    not_good_for = ["languages other than Brazilian Portuguese"]
    input_schema = {"type": "object", "required": ["text"], "properties": {
        "text": {"type": "string"}, "voice_id": {"type": "string", "enum": VOZES, "default": "dora"},
        "speed": {"type": "number", "default": 1.0}, "output_path": {"type": "string"}}}
    resource_profile = ResourceProfile(cpu_cores=2, ram_mb=1024, vram_mb=0, disk_mb=900, network_required=False)
    retry_policy = RetryPolicy(max_retries=1, retryable_errors=[])
    idempotency_key_fields = ["text", "voice_id", "speed"]
    side_effects = ["writes audio file and sentence timings to output_path"]
    user_visible_verification = ["Listen to generated audio for intelligibility"]

    def get_status(self) -> ToolStatus:
        ok = FALAR.is_file() and (CACHE / "kokoro-multi-lang-v1_0/.ok").is_file()
        return ToolStatus.AVAILABLE if ok else ToolStatus.UNAVAILABLE

    def estimate_cost(self, inputs: dict[str, Any]) -> float:
        return 0.0

    def execute(self, inputs: dict[str, Any]) -> ToolResult:
        if self.get_status() != ToolStatus.AVAILABLE:
            return ToolResult(success=False, error="Kokoro não instalado. " + self.install_instructions)
        inicio = time.time()
        voz = inputs.get("voice_id") or "dora"
        if voz not in VOZES:
            return ToolResult(success=False, error=f"Voz desconhecida: {voz}. Use {VOZES}")
        out = Path(inputs.get("output_path") or "kokoro.wav").with_suffix(".wav").resolve()
        r = subprocess.run([sys.executable, str(FALAR), "-o", str(out), "--voz", voz,
                            "--velocidade", str(inputs.get("speed") or 1.0), "--", inputs["text"]],
                           capture_output=True, text=True, timeout=600)
        if r.returncode:
            return ToolResult(success=False, error=r.stderr[-800:])
        tempos = json.loads(out.with_suffix(".json").read_text(encoding="utf-8"))
        return ToolResult(success=True, data={"provider": self.provider, "voice_id": voz, "output": str(out), "format": "wav",
                          "audio_duration_seconds": tempos["duracao"], "sentences": tempos["frases"]},
                          artifacts=[str(out)], model="kokoro-82m-v1.0", duration_seconds=round(time.time() - inicio, 2))
