// ============================================================
// 🤖 AI Portfolio Chatbot – Najeeb Ullah
// Smart keyword-based assistant for portfolio.
// ============================================================

const chatbotResponses = [
  // ── Greetings ──────────────────────────────────────────────
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy', 'greetings', 'sup', 'start'],
    response: `👋 Hi there! I'm Najeeb's AI assistant.<br><br>
I can tell you about his <strong>research projects</strong>, <strong>education</strong>,
<strong>technical skills</strong>, <strong>professors</strong>, and more.<br><br>
What would you like to know? 😊`
  },

  // ── About / Introduction ───────────────────────────────────
  {
    keywords: ['who is', 'about najeeb', 'tell me about', 'introduce', 'who are you', 'yourself', 'najeeb ullah'],
    response: `🧠 <strong>Najeeb Ullah</strong> is an AI Researcher and MSc student at
<strong>National Taipei University (NTPU), Taiwan</strong>.<br><br>
He serves as a Research Assistant at
<a href="https://www.aifitesg.org/" target="_blank">IFIT Lab</a>, where he works on
cutting-edge projects in <strong>deep learning</strong>, <strong>medical imaging</strong>,
and <strong>smart healthcare systems</strong>.<br><br>
Originally from Pakistan 🇵🇰, now based in Taiwan 🇹🇼.`
  },

  // ── All Research / Projects ────────────────────────────────
  {
    keywords: ['research', 'projects', 'what is he working', 'current work', 'ongoing', 'what does he do', 'all projects'],
    response: `🔬 Najeeb's research projects:<br><br>
🔵 <strong>Ongoing:</strong><br>
📋 NTCIR-19 — Japanese medical emergency text classification<br>
💪 Fatigue Detection — Biosignal (sEMG/EEG) deep learning<br><br>
🟢 <strong>Completed:</strong><br>
🦷 Dental Implant Detection — CNN/YOLO panoramic X-ray model<br>
💬 SmartCare — AI chatbot for breast cancer awareness<br>
🩺 Breast Cancer CAD — CNN + Radiomics + XAI (CBIS-DDSM)<br>
🩸 Diabetes Prediction — ML + LLaMA 3.2 on 438K EHR records<br>
🎓 HU-University AI Chatbot — NLP + TensorFlow<br>
🌿 Weed Detection — InceptionV3 agriculture AI (FYP)<br><br>
Ask me about any project for details!`
  },

  // ── Dental Implant ─────────────────────────────────────────
  {
    keywords: ['dental', 'implant', 'teeth', 'x-ray', 'xray', 'radiograph', 'panoramic', 'tooth', 'yolo', 'cnn'],
    response: `🦷 <strong>Dental Implant Detection</strong> — 🟢 Completed<br><br>
Developed a <strong>CNN / YOLO-based deep learning model</strong> to automatically
detect and classify dental implants in panoramic radiographs.<br><br>
📍 <strong>Lab:</strong> IFIT Lab, NTPU<br>
🤝 <strong>Collaboration:</strong> Taipei Medical University (TMU)<br>
👨‍🏫 <strong>Supervisor:</strong> Prof. Min-Yuh Day<br>
📅 <strong>Duration:</strong> 05-2025 – 10-2025<br>
📄 <strong>Target:</strong> Manuscript for <em>Oral Diseases</em> (Wiley)`
  },

  // ── NTCIR-19 ───────────────────────────────────────────────
  {
    keywords: ['ntcir', 'japanese', 'emergency', 'classification', 'mednlp', 'japan', 'triage', 'nlp task', 'nii'],
    response: `📋 <strong>NTCIR-19 MedNLP Task</strong><br><br>
An international shared task hosted by
<strong>National Institute of Informatics (NII), Tokyo</strong>.<br><br>
Najeeb is developing <strong>transformer-based NLP models</strong> to classify
Japanese medical emergency text records for:<br>
• AI-driven clinical triage 🏥<br>
• Decision support in Japanese healthcare systems<br>
• Cross-lingual medical language processing<br><br>
📅 Status: <strong>Ongoing (2025 – Present)</strong>`
  },

  // ── SmartCare Chatbot ──────────────────────────────────────
  {
    keywords: ['smartcare', 'breast cancer', 'cancer chatbot', 'awareness', 'pytorch nlp', 'health chatbot'],
    response: `💬 <strong>SmartCare – Breast Cancer Awareness AI Chatbot</strong> — 🟢 Completed<br><br>
A departmental AI project at NTPU built with
<strong>PyTorch</strong> and <strong>Natural Language Processing (NLP)</strong>.<br><br>
The chatbot provides users with:<br>
• Information on breast cancer symptoms 🔍<br>
• Prevention strategies and lifestyle tips 💡<br>
• Screening support and guidance 🩺<br><br>
📅 <strong>Duration:</strong> 06-2025 – 10-2025`
  },

  // ── Fatigue Detection ──────────────────────────────────────
  {
    keywords: ['fatigue', 'exercise', 'emg', 'eeg', 'biosignal', 'muscle', 'performance', 'semg', 'signal'],
    response: `💪 <strong>Fatigue Detection Project</strong><br><br>
Analyzing physical fatigue using <strong>biosignal data (sEMG &amp; EEG)</strong>
combined with deep learning techniques.<br><br>
🔍 <strong>Objectives:</strong><br>
• Evaluate muscle activity changes under exercise stress<br>
• Build real-time fatigue prediction models<br>
• Contribute to smart healthcare wearable systems<br><br>
📅 Status: <strong>Ongoing (02-2025 – Present)</strong>`
  },

  // ── Breast Cancer CAD ──────────────────────────────────────
  {
    keywords: ['breast cancer cad', 'cad system', 'mammography', 'cbis', 'ddsm', 'radiomics', 'grad-cam', 'shap', 'lime', 'temperature scaling', 'dca', 'resnet', 'densenet', 'fusion', 'benign', 'malignant'],
    response: `🩺 <strong>AI-Based CAD System for Breast Cancer Classification</strong> — 🟢 Completed<br><br>
End-to-end Computer-Aided Diagnosis system using the <strong>CBIS-DDSM</strong> mammography dataset.<br><br>
🧠 <strong>Deep Learning:</strong> ResNet18, DenseNet121, GoogLeNet, SqueezeNet on full &amp; ROI images<br>
📊 <strong>Radiomics:</strong> Logistic Regression, Random Forest, SVM, XGBoost on extracted features<br>
🔗 <strong>Fusion:</strong> Late, weighted, stacking &amp; joint XGBoost fusion strategies<br>
🔍 <strong>XAI:</strong> Grad-CAM++, SHAP, LIME for explainability<br>
⚖️ <strong>Calibration:</strong> Temperature Scaling + Decision Curve Analysis<br><br>
📅 <strong>Duration:</strong> 07-2025 – 11-2025`
  },

  // ── Diabetes LLaMA ─────────────────────────────────────────
  {
    keywords: ['diabetes', 'llama', 'llm', 'ehr', 'electronic health', 'random forest', 'xgboost diabetes', 'few-shot', 'zero-shot', 'prompt engineering', 'ppoullmehr', 'hba1c', 'fbs', 'bmi diabetes'],
    response: `🩸 <strong>PPOULLMEHR: Diabetes Risk Prediction with ML &amp; LLaMA 3.2</strong> — 🟢 Completed<br><br>
End-to-end diabetes prediction pipeline on <strong>438,380+ EHR records</strong> (D1–D10 datasets).<br><br>
🤖 <strong>ML Models:</strong> Random Forest &amp; XGBoost → <strong>AUC 1.00</strong><br>
🦙 <strong>LLM:</strong> LLaMA 3.2 via Ollama, tested with zero-shot to 6-shot prompting<br>
&nbsp;&nbsp;&nbsp;→ 6-shot achieved <strong>89% accuracy, F1 0.887</strong><br>
🔬 <strong>Features:</strong> HbA1c, FBS, BMI, Age, Hypertension, Heart Disease<br>
💡 <strong>Key finding:</strong> Hybrid ML + LLM combines predictive power with natural-language clinical reasoning<br><br>
📅 <strong>Duration:</strong> 08-2025 – 11-2025`
  },

  // ── Past Projects ──────────────────────────────────────────
  {
    keywords: ['weed detection', 'agriculture', 'fyp', 'final year', 'inceptionv3', 'flask', 'opencv'],
    response: `🌿 <strong>AI-Based Weed Detection (Final Year Project)</strong><br><br>
Built an AI model using <strong>InceptionV3</strong> and <strong>image processing</strong>
to detect and classify weeds in crop images.<br><br>
🔧 <strong>Stack:</strong> InceptionV3, Flask, OpenCV, Python<br>
🌐 Created a web app helping farmers identify weeds and make data-driven decisions.<br>
📅 Completed: 03-2023 – 02-2024<br>
🏛️ <strong>Hazara University, Pakistan</strong>`
  },

  {
    keywords: ['university chatbot', 'hu chatbot', 'hazara chatbot', 'admission', 'tensorflow chatbot'],
    response: `🎓 <strong>HU-University AI Chatbot</strong><br><br>
A text-based AI assistant built with <strong>NLP and TensorFlow</strong> to automate
university inquiries about:<br>
• Admissions & merit results 📋<br>
• Sports & campus services 🏟️<br>
• Student support queries 💬<br><br>
📅 Completed: 03-2022 – 01-2023 | 🏛️ Hazara University`
  },

  // ── Education ──────────────────────────────────────────────
  {
    keywords: ['education', 'study', 'degree', 'university', 'ntpu', 'hazara', 'taiwan', 'pakistan', 'msc', 'bsc', 'bachelor', 'master', 'graduate', 'academic'],
    response: `🎓 <strong>Najeeb's Academic Journey:</strong><br><br>
📘 <strong>MSc Smart Healthcare Management (SHM)</strong><br>
&nbsp;&nbsp;&nbsp;National Taipei University, Taiwan 🇹🇼<br>
&nbsp;&nbsp;&nbsp;2025 – Present<br><br>
📗 <strong>BSc Software Engineering</strong><br>
&nbsp;&nbsp;&nbsp;Hazara University, Pakistan 🇵🇰<br>
&nbsp;&nbsp;&nbsp;2020 – 2024`
  },

  // ── Skills ─────────────────────────────────────────────────
  {
    keywords: ['skill', 'tech', 'technology', 'programming', 'python', 'pytorch', 'tensorflow', 'framework', 'tool', 'stack', 'language', 'code', 'software'],
    response: `💻 <strong>Najeeb's Technical Skills:</strong><br><br>
🤖 <strong>AI / ML:</strong> PyTorch · TensorFlow · YOLOv8/YOLO11 · OpenCV · CNNs<br>
💻 <strong>Programming:</strong> Python · C++ · SQL · FastAPI · JavaScript<br>
🧠 <strong>Tools &amp; Platforms:</strong> MATLAB · GitHub · Streamlit · Google Colab · VS Code<br>
🌐 <strong>Languages:</strong> English · Urdu`
  },

  // ── Contact ────────────────────────────────────────────────
  {
    keywords: ['contact', 'email', 'reach', 'linkedin', 'github', 'connect', 'message', 'social', 'talk', 'get in touch'],
    response: `📬 <strong>Connect with Najeeb:</strong><br><br>
📧 <a href="mailto:nuhm410@gmail.com">nuhm410@gmail.com</a><br>
🐙 <a href="https://github.com/najeeb-ullahr" target="_blank">github.com/najeeb-ullahr</a><br>
💼 <a href="https://www.linkedin.com/in/nur9" target="_blank">linkedin.com/in/nur9</a><br><br>
<em>Open to collaborations in AI research &amp; healthcare innovation!</em> 🤝`
  },

  // ── Professor ─────────────────────────────────────────────
  {
    keywords: ['professor', 'supervisor', 'day', 'advisor', 'ifit', 'mentor', 'min-yuh', 'pi', 'lab director'],
    response: `👨‍🏫 <strong>Prof. Min-Yuh Day (戴敏育)</strong><br><br>
Director of <strong>IFIT Lab</strong> at National Taipei University.<br><br>
• Leading expert in AI &amp; Smart Healthcare Systems<br>
• Specializes in deep learning, data science, and digital health<br>
• Principal Investigator of the Dental Implant Detection Project (NTPU × TMU)<br><br>
🔗 <a href="https://web.ntpu.edu.tw/~myday/" target="_blank">Visit Profile →</a>`
  },

  // ── IFIT Lab ──────────────────────────────────────────────
  {
    keywords: ['ifit', 'lab', 'aifitesg', 'institute', 'research lab', 'ntpu lab'],
    response: `🔬 <strong>IFIT Lab</strong> (Intelligent Finance &amp; IT Research Lab)<br><br>
Based at <strong>National Taipei University, Taiwan</strong>.<br><br>
The lab focuses on AI-driven research in:<br>
• Healthcare &amp; medical imaging 🏥<br>
• Smart financial systems 💹<br>
• Natural language processing 🗣️<br><br>
Najeeb is a Research Assistant here under Prof. Min-Yuh Day.<br>
🌐 <a href="https://www.aifitesg.org/" target="_blank">aifitesg.org</a>`
  },

  // ── Certificates ──────────────────────────────────────────
  {
    keywords: ['certificate', 'certification', 'achievement', 'award', 'nvidia', 'microsoft', 'osha', 'aree', 'accomplishment'],
    response: `🏅 <strong>Najeeb's Certifications &amp; Achievements:</strong><br><br>
🥇 <strong>NVIDIA</strong> – Generative AI Explained (2025)<br>
🎓 <strong>AREE</strong> – Academic Research Ethics Education (2025)<br>
🛡️ <strong>OSHA</strong> – Occupational Safety &amp; Health, Taiwan (2025)<br>
☁️ <strong>Microsoft</strong> – Azure Computer Vision App<br>
🤝 Connected Pakistan Conference – AI Community Member<br>
🤖 Metrix Tech Fest – AI &amp; Innovation Participant`
  },

  // ── Publications ──────────────────────────────────────────
  {
    keywords: ['publication', 'paper', 'publish', 'journal', 'article', 'conference', 'manuscript', 'wiley'],
    response: `📚 <strong>Publications &amp; Research Output:</strong><br><br>
Najeeb is actively preparing research manuscripts.<br><br>
🦷 <strong>Dental Implant Detection Paper</strong><br>
&nbsp;&nbsp;&nbsp;Target Journal: <em>Oral Diseases</em> (Wiley)<br>
&nbsp;&nbsp;&nbsp;Status: Manuscript in preparation<br><br>
📋 <strong>NTCIR-19 MedNLP Shared Task</strong><br>
&nbsp;&nbsp;&nbsp;Ongoing research with publication expected<br><br>
🚀 More publications coming as projects progress!`
  },

  // ── Collaboration ─────────────────────────────────────────
  {
    keywords: ['collaborate', 'collaboration', 'opportunity', 'open', 'hire', 'internship', 'work together', 'partnership'],
    response: `🤝 <strong>Open to Collaboration!</strong><br><br>
Najeeb welcomes opportunities in:<br>
• AI &amp; deep learning research 🔬<br>
• Medical imaging and healthcare AI 🏥<br>
• NLP and language model projects 🗣️<br>
• Joint academic publications 📄<br><br>
📧 Reach out: <a href="mailto:nuhm410@gmail.com">nuhm410@gmail.com</a>`
  },

  // ── Fun / Personality ─────────────────────────────────────
  {
    keywords: ['hobby', 'hobbies', 'fun', 'interest', 'outside', 'free time', 'personal'],
    response: `😄 Beyond research, Najeeb is passionate about:<br><br>
• 🌍 Exploring different cultures (he moved from Pakistan to Taiwan!)<br>
• 📖 Reading about AI breakthroughs and tech trends<br>
• 🧩 Solving complex problems through code<br>
• 🎯 Aiming to publish impactful research in healthcare AI<br><br>
He's on a mission to make AI <strong>meaningful for healthcare</strong>! 💡`
  }
];

const defaultResponse = `🤔 I'm not sure about that one!<br><br>
Try asking about:<br>
🔬 <strong>Research</strong> — dental implants, NTCIR-19, fatigue, chatbot<br>
🎓 <strong>Education</strong> — NTPU, Hazara University<br>
💻 <strong>Skills</strong> — Python, PyTorch, YOLO, TensorFlow<br>
👨‍🏫 <strong>Professor</strong> — Prof. Min-Yuh Day<br>
📬 <strong>Contact</strong> — email, GitHub, LinkedIn<br>
🏅 <strong>Certificates</strong> — NVIDIA, Microsoft, OSHA`;

// ─────────────────────────────────────────────────────────────
// DOM References
// ─────────────────────────────────────────────────────────────
const chatToggle   = document.getElementById('chatbotToggle');
const chatWindow   = document.getElementById('chatbotWindow');
const chatClose    = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput    = document.getElementById('chatInput');
const chatSend     = document.getElementById('chatSend');

if (!chatToggle) {
  console.warn('Chatbot: #chatbotToggle not found');
} else {
  init();
}

function init() {
  // ── Open / Close ───────────────────────────────────────────
  chatToggle.addEventListener('click', () => {
    const isOpen = chatWindow.classList.toggle('active');
    chatToggle.classList.toggle('active', isOpen);
    // Hide ping badge when opened
    const ping = chatToggle.querySelector('.fab-ping');
    if (isOpen) {
      if (ping) ping.style.display = 'none';
      setTimeout(() => chatInput && chatInput.focus(), 350);
    }
  });

  chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
    chatToggle.classList.remove('active');
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (
      chatWindow.classList.contains('active') &&
      !chatWindow.contains(e.target) &&
      !chatToggle.contains(e.target)
    ) {
      chatWindow.classList.remove('active');
      chatToggle.classList.remove('active');
    }
  });

  // ── Suggestion Buttons ────────────────────────────────────
  document.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const raw = btn.textContent.replace(/[\u{1F000}-\u{1FFFF}]/gu, '').trim();
      sendMessage(raw);
    });
  });

  // ── Send Message ──────────────────────────────────────────
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(chatInput.value);
    }
  });

  chatSend.addEventListener('click', () => sendMessage(chatInput.value));
}

// ─────────────────────────────────────────────────────────────
// Core Functions
// ─────────────────────────────────────────────────────────────
function sendMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  appendMessage(text, 'user');
  chatInput.value = '';
  chatSend.disabled = true;

  const typingEl = appendTyping();
  const delay = 700 + Math.random() * 600;

  setTimeout(() => {
    typingEl.remove();
    const reply = getResponse(text.toLowerCase());
    appendMessage(reply, 'bot');
    chatSend.disabled = false;
    scrollBottom();
  }, delay);
}

function getResponse(input) {
  for (const item of chatbotResponses) {
    if (item.keywords.some(kw => input.includes(kw))) {
      return item.response;
    }
  }
  return defaultResponse;
}

function appendMessage(html, sender) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('msg', sender === 'user' ? 'user-msg' : 'bot-msg');
  const bubble = document.createElement('div');
  bubble.classList.add('msg-bubble');
  bubble.innerHTML = html;
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  scrollBottom();
  return wrapper;
}

function appendTyping() {
  const wrapper = document.createElement('div');
  wrapper.classList.add('msg', 'bot-msg');
  wrapper.innerHTML = `
    <div class="msg-bubble typing-indicator">
      <span></span><span></span><span></span>
    </div>`;
  chatMessages.appendChild(wrapper);
  scrollBottom();
  return wrapper;
}

function scrollBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
