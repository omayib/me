<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/llm-chiptune.webp" alt="LLM-Chiptune" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">LLM-Chiptune <span class="text-muted fw-normal">· Music LLM fine-tuning</span></h3>
        <p><strong>Goal:</strong> generate chiptune-style game music from a text prompt.</p>
        <p><strong>What I built:</strong> fine-tuned MIDI-LLM (Llama 3.2 1B extended for MIDI tokens) with LoRA on chiptune data, then evaluated it with objective musical-feature comparisons and listening tests.</p>
        <p><strong>Outcome:</strong> training metrics were modest, but the feature comparisons and listening confirmed real stylistic transfer. The model is public on Hugging Face.</p>
        <p class="project-stack"><span class="badge bg-light text-dark border">Python</span> <span class="badge bg-light text-dark border">PyTorch</span> <span class="badge bg-light text-dark border">Hugging Face Transformers</span> <span class="badge bg-light text-dark border">PEFT / LoRA</span> <span class="badge bg-light text-dark border">MIDI</span></p>
        <p class="project-links mb-0"><a href="https://huggingface.co/omayib/Llama-3.2-1B-Chiptune-MIDI" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Model on Hugging Face</a></p>
    </div>
</div>

<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/tralala-trilili.webp" alt="Tralala-Trilili" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">Tralala-Trilili <span class="text-muted fw-normal">· End-to-end ML with MLOps</span></h3>
        <p><strong>Goal:</strong> predict how popular an Indonesian song lyric will be (low, moderate, very popular) and show which words drive the prediction.</p>
        <p><strong>What I built:</strong> a dataset of 1,260 songs from daily Spotify Indonesia charts (scraped from Kworb) paired with LRCLIB lyrics. I benchmarked seven methods under a leak-free protocol, from SVM + SMOTE to fine-tuned IndoBERT. A GitHub Actions pipeline retrains the model every day and publishes it to Hugging Face only when it passes a validation gate. The Streamlit app loads the latest model without a redeploy.</p>
        <p><strong>Outcome:</strong> the production model (TF-IDF + class-weighted Logistic Regression) reaches 0.45 macro-F1, about 2× the baseline.</p>
        <p class="project-stack"><span class="badge bg-light text-dark border">Python</span> <span class="badge bg-light text-dark border">scikit-learn</span> <span class="badge bg-light text-dark border">IndoBERT</span> <span class="badge bg-light text-dark border">GitHub Actions</span> <span class="badge bg-light text-dark border">Hugging Face Hub</span> <span class="badge bg-light text-dark border">Streamlit</span> <span class="badge bg-light text-dark border">Web scraping</span></p>
        <p class="project-links mb-0"><a href="https://tralala-trilili.streamlit.app" target="_blank"><i class="bi bi-play-circle"></i> Live app</a> · <a href="https://huggingface.co/omayib/tralala-trilili" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Model</a> · <a href="https://omayib.github.io/tralala-trilili/" target="_blank"><i class="bi bi-info-circle"></i> Project page</a></p>
    </div>
</div>

<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/beatcraft.webp" alt="Crafting Beat" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">Crafting Beat <span class="text-muted fw-normal">· Generative game-music engine · Founder &amp; AI engineer</span></h3>
        <p><strong>Goal:</strong> give game developers signature music without needing sound-design skills.</p>
        <p><strong>What I built:</strong> a music engine written from scratch in Python on top of pre-trained Transformer and BERT models, packaged and distributed on PyPI.</p>
        <p><strong>Outcome:</strong> the engine ships as an installable library and powers the Crafting Beat product. The same research direction, adaptive generative music for games, won a 2024 national research grant.</p>
        <p class="project-stack"><span class="badge bg-light text-dark border">Python</span> <span class="badge bg-light text-dark border">Transformers</span> <span class="badge bg-light text-dark border">BERT</span> <span class="badge bg-light text-dark border">PyPI packaging</span></p>
        <p class="project-links mb-0"><a href="https://omayib.github.io/BeatCraft" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Product site</a></p>
    </div>
</div>

<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/hizarainfloating.webp" alt="Hizara Chat Agent" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">Hizara Chat Agent <span class="text-muted fw-normal">· RAG product · Founder &amp; AI engineer</span></h3>
        <p><strong>Goal:</strong> let website visitors ask a question instead of clicking through pages to find an answer.</p>
        <p><strong>What I built:</strong> a Retrieval-Augmented Generation plugin for WordPress, written from scratch in PHP, that answers from the site's own content library. Site owners choose the language model through configurable API settings.</p>
        <p class="project-stack"><span class="badge bg-light text-dark border">RAG</span> <span class="badge bg-light text-dark border">LLM APIs</span> <span class="badge bg-light text-dark border">PHP</span> <span class="badge bg-light text-dark border">WordPress</span></p>
        <p class="project-links mb-0"><a href="https://omayib.github.io/zara/" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Product site</a></p>
    </div>
</div>

<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/agentic-ai.webp" alt="Hybrid agentic workflow" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">Hybrid Agentic Workflow <span class="text-muted fw-normal">· Multi-model orchestration</span></h3>
        <p><strong>Goal:</strong> automate everyday operations work without sending private data to a cloud model.</p>
        <p><strong>What I built:</strong> an agent system that routes heavy reasoning to DeepSeek-V4-Flash via API and keeps private, local tasks (POS monitoring, FTP deployment, GitHub hooks) on small models (Llama 3, Qwen 3.5, Gemma 4) running on my own hardware through Ollama.</p>
        <p class="project-stack mb-0"><span class="badge bg-light text-dark border">AI agents</span> <span class="badge bg-light text-dark border">Ollama</span> <span class="badge bg-light text-dark border">DeepSeek API</span> <span class="badge bg-light text-dark border">Local LLMs</span> <span class="badge bg-light text-dark border">Python</span></p>
    </div>
</div>

<div class="project d-flex flex-column flex-md-row align-items-start mb-5">
    <img src="static/assets/img/google-script.svg" alt="Google Apps Script" class="img-fluid rounded shadow me-4 mb-3 mb-md-0" style="width: 175px; object-fit: cover;">
    <div>
        <h3 class="mt-0 h5">University Process Automation <span class="text-muted fw-normal">· Business process automation</span></h3>
        <p><strong>Goal:</strong> replace paper and email-based administration in a university department.</p>
        <p><strong>What I built:</strong> personalized mailers for students and faculty, a multi-stakeholder approval and grade-claim flow for credit conversions (MBKM), QR-code document approval, a digital thesis-supervision logbook, and a Google Sheets extension for semester course planning.</p>
        <p class="project-stack mb-0"><span class="badge bg-light text-dark border">Google Apps Script</span> <span class="badge bg-light text-dark border">Google Sheets</span> <span class="badge bg-light text-dark border">HTML5</span> <span class="badge bg-light text-dark border">AI</span></p>
    </div>
</div>

#### Other products I led
- **[Launchinpad](https://launchinpad.amikom.ac.id/)** (product owner): a platform that collects and tracks students' final projects to connect academic work with industry needs. I initiated the project and assembled the team that built it.
- **[informatika.amikom.ac.id](https://www.informatika.amikom.ac.id)**: rebuilt an outdated department website on WordPress with a new landing page and full Google Analytics integration to track visitor behavior.
