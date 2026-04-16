<p align="center">
  <img src="ui/public/logo.png" alt="Autonomy Voice" width="80" />
</p>

<h1 align="center">Autonomy Voice</h1>

<p align="center">
  <strong>AI Voice Agent Platform by Autonomy AI</strong><br/>
  Build, deploy and scale production-grade AI voice agents — inbound & outbound.
</p>

<p align="center">
  <a href="https://autonomy.org.in">Website</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#configuration">Configuration</a>
</p>

---

## What is Autonomy Voice?

Autonomy Voice is Autonomy AI's self-hosted AI voice agent platform. It lets you:

- **Build** voice agent workflows visually — no-code drag-and-drop canvas
- **Deploy** inbound & outbound calling pipelines via Telnyx, Twilio, or custom SIP
- **Scale** with BYOK (Bring Your Own Keys) for STT, LLM, and TTS providers
- **Observe** every call — transcripts, recordings, usage analytics, cost tracking

Built on top of [Dograh](https://github.com/dograhQ/dograh) (BSD-2-Clause), white-labelled and extended by Autonomy AI.

---

## Supported Providers

| Layer | Providers |
|---|---|
| **LLM** | OpenAI, Anthropic, Gemini, Groq, DeepSeek, Azure, AWS Bedrock, OpenRouter |
| **STT** | Deepgram, AssemblyAI, Gladia, Speechmatics, Sarvam, OpenAI Whisper, Cartesia |
| **TTS** | ElevenLabs, Cartesia, Deepgram, OpenAI, Rime, Camb, Sarvam |
| **Telephony** | Telnyx, Twilio, Cloudonix, Asterisk ARI |

---

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+
- Python 3.12+

### 1. Clone and configure

```bash
git clone https://github.com/Ashutosh3142857/autonomy-voice.git
cd autonomy-voice
cp .env.example .env
# Edit .env with your keys
```

### 2. Start all services

```bash
docker compose up -d
```

### 3. Open the dashboard

Navigate to **http://localhost:3010** and sign up for a local account.

---

## Architecture

```
+---------------------------------------------------------+
|                    Autonomy Voice                       |
|                                                         |
|  +-----------+   +-----------+   +-----------------+   |
|  |  Next.js  |   |  FastAPI  |   | Pipecat Pipeline|   |
|  |    UI     |<--|   (API)   |-->| STT -> LLM ->TTS|   |
|  +-----------+   +-----------+   +-----------------+   |
|                       |                                 |
|               +-------+--------+                        |
|          +----+----+      +----+---+                    |
|          |Postgres |      | Redis  |                    |
|          +---------+      +--------+                    |
|                       |                                 |
|               +--------+-------+                        |
|               |  MinIO / S3    |  (recordings)          |
|               +----------------+                        |
+---------------------------------------------------------+
```

---

## Configuration

Copy `.env.example` to `.env`. Key variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `OSS_JWT_SECRET` | JWT signing secret — change in production |
| `BACKEND_API_ENDPOINT` | API server URL |
| `UI_APP_URL` | UI server URL |
| `MINIO_*` | Object storage config |
| `ENABLE_AWS_S3` | Use AWS S3 instead of MinIO |

All LLM/STT/TTS provider keys are configured per-user via the dashboard (BYOK model).

---

## Self-Hosting in Production

See `scripts/setup_remote.sh` for the full VPS setup guide including Nginx, SSL, TURN server, and rolling updates.

---

## License

Autonomy Voice is built on [Dograh](https://github.com/dograhQ/dograh) licensed under the **BSD 2-Clause License**. See [LICENSE](LICENSE) for full terms. The original copyright notice is retained as required.

---

Built with love by [Autonomy AI](https://autonomy.org.in)
