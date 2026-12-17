// EDIT THESE ARRAYS with your verified information. No framework or server required.
// ============================================================================
// 01. PORTFOLIO CONTENT
// Edit the records below to update the site. Keep property names unchanged: the
// rendering functions and category filters depend on these exact field names.
// ============================================================================
const data = {
  /* ==========================================================
   ACADEMIC EDUCATION
   Verified against academic certificates.
   ========================================================== */

  education: [
    // 01. Master's Degree — National Taipei University
    {
      year: 2025,

      title:
        "Master Program in Artificial Intelligence Applications and Management (AIAM)",

      institution:
        "International College of Sustainability Innovations, National Taipei University, New Taipei City, Taiwan",

      description:
        "Artificial Intelligence, Deep Learning, Healthcare Technology, and Management",

      date: "2025 – Present",

      image: "assets/images/background/NTPU_CON.jpeg",
    },

    // 02. Bachelor's Degree — Hazara University
    {
      year: 2024,

      title: "Bachelor of Studies in Software Engineering",

      institution: "Hazara University, Mansehra, Pakistan",

      description:
        "Software Engineering, Programming, Computer Science, and Software Development",

      date: "2020 – 2024",

      image: "assets/images/background/HU_CON1.jpeg",
    },

    // 03. Diploma — Khyber Pakhtunkhwa Board
    {
      year: 2020,

      title: "Diploma in Information Technology (DIT)",

      institution: "Cyber Institute of Technology, Shabqadar, Pakistan",

      description:
        "One-year Information Technology diploma awarded by the Khyber Pakhtunkhwa Board of Technical Education, Peshawar, Pakistan. Grade: A+.",

      date: "2019 – 2020",

      image: "assets/images/background/DIT_CON.png",
    },
  ],

  // Professional and research appointments shown in the experience timeline.
  experience: [
    {
      date: "May 2025 – Present",

      position: "AI Research Assistant",

      institution:
        "Intelligent Financial Innovation Technology Lab (IFIT Lab), NTPU",

      description:
        "Conducting AI-driven healthcare research under Prof. Min-Yuh Day, focusing on medical image analysis, multilingual NLP, and predictive modeling. Developing deep-learning frameworks for clinical imaging, emergency triage, and biomedical data analysis.",

      tags: [
        "Deep Learning",

        "Computer Vision",

        "NLP",

        "Healthcare AI",

        "Python",
      ],
    },

    {
      date: "June 2025 – May 2026",

      position: "Research Assistant",

      institution: "SHAIL Lab · National Taipei University",

      description:
        "Conducted healthcare AI research under Dr. Yankuba B. Manga, specializing in explainable medical imaging, multimodal learning, and conversational AI. Developed and evaluated intelligent healthcare applications, including pneumonia analysis, breast cancer classification, and healthcare chatbots such as CareBot.",

      tags: [
        "Explainable AI",

        "Medical Imaging",

        "Multimodal AI",

        "Healthcare Chatbots",

        "PyTorch",
      ],
    },

    {
      date: "August 2024 – February 2025",

      position: "Data Scientist Intern",

      institution:
        "Khyber Pakhtunkhwa Technical Education and Vocational Training Authority (KP-TEVTA-PAKISTAN)",

      description:
        "Applied data science and machine learning techniques to educational analytics and predictive modeling. Performed data preprocessing, exploratory analysis, and visualization, while developing analytical dashboards to support performance monitoring and data-driven decision-making.",

      tags: [
        "Data Science",

        "Machine Learning",

        "Python",

        "Data Visualization",

        "Predictive Analytics",
      ],
    },
  ],

  /* ==========================================================
   03. RESEARCH PROJECTS — ACADEMIC PORTFOLIO

   PURPOSE:
   Display academic research projects with professional
   descriptions and presentation preview images.

   FEATURES:
   - 10 research projects.
   - Updated official research titles.
   - Compact academic descriptions.
   - Actual presentation previews where available.
   - No technical keyword badges.
   - Email-based document request system.

   PRIVACY:
   Presentation PDFs are not linked directly in this array.
   Research materials will be available upon request.

   FUTURE UPDATES:
   - Update the image field when a preview is available.
   - Update project descriptions after publication.
   - Add new projects without changing the renderer.
   ========================================================== */

  research: [
    // ========================================================
    // 01. IMPLANT-GEO — AID-GEO RESEARCH FRAMEWORK
    // ========================================================

    {
      label: "IMPLANT-GEO",

      title:
        "AID-GEO: An Anatomically Interpretable Deep Learning Framework for Automated Dental Implant Angulation and Inter-Implant Divergence Analysis in Panoramic Radiographs",

      description:
        "Developed a geometry-driven deep-learning framework integrating oriented object detection, six-point anatomical keypoint estimation, and deterministic geometric analysis to measure implant angulation and inter-implant divergence in panoramic radiographs.",

      // Research presentation preview
      image: "assets/docs/project/image/IFIT_Meeting_2026_09_30_page-0001.jpg",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 02. MED-NLP — NTCIR-19 MedNLP-CALL
    // ========================================================

    {
      label: "MED-NLP",

      title:
        "IMNTPU at NTCIR-19 MedNLP-CALL: Multilingual Emergency Call Triage and Summarization with Hybrid NLP Strategies",

      description:
        "Investigated multilingual natural language processing approaches for emergency call triage classification and clinical summarization across five languages, combining transformer encoders, generative augmentation, semantic filtering, ensemble learning, and language-adaptive summarization.",

      // NTCIR-19 research preview
      image: "assets/docs/project/image/NTCIR19.png",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 03. DENTAL-AI — MARGINAL BONE LOSS ASSESSMENT
    // ========================================================

    {
      label: "DENTAL-AI",

      title:
        "A Clinically Interpretable Framework for Quantitative Marginal Bone Loss Assessment Using Anatomical Keypoint Modeling in Panoramic Radiographs",

      description:
        "Investigated automated dental implant detection and quantitative marginal bone loss assessment using oriented bounding boxes and anatomical keypoint modeling. The framework supports standardized analysis of peri-implant structures in panoramic dental radiographs.",

      // USTP 2026 research presentation preview
      image:
        "assets/docs/project/image/2026_Slides_Development_of_a_Deep_Learning_for_Dental_Implant_Detection_in_Panoramic_Radiographs_20260618_page-0001.jpg",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 04. PNEUMOXVL — PEDIATRIC PNEUMONIA CLASSIFICATION
    // ========================================================
    {
      label: "EEG-EMG",

      title:
        "Multi-Model Signal Fusion for Fatigue Prediction During a Single Bout of Cycling and Squatting",

      description:
        "Investigated exercise-related fatigue using electroencephalography and surface electromyography signals, applying signal preprocessing, feature extraction, and deep-learning models to analyze physiological responses during physical activity.",

      // Add research preview when available
      image:
        "assets\\docs\\project\\image\\Academic AIAM Fatigue Prediction Title Slide.png",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 05. AURORA — MULTIMODAL BREAST CANCER ANALYSIS
    // ========================================================

    {
      label: "PNEUMOXVL",

      title:
        "PneumoXVL: Explainable Deep Learning for Pediatric Pneumonia Classification in Chest Radiographs",

      description:
        "Investigated convolutional neural networks and vision transformer architectures for pediatric pneumonia classification using chest radiographs, incorporating explainability techniques to support interpretation of model predictions.",

      // Add research preview when available
      image:
        "assets\\docs\\project\\image\\PneumoXVL_ Explainable Pediatric Pneumonia AI.png",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 06. CBIS-DDSM — BREAST MASS CLASSIFICATION
    // ========================================================

    {
      label: "CBIS-DDSM",

      title:
        "Breast Mass Classification Using Deep Learning and Radiomics in Mammographic Images",

      description:
        "Investigated mammographic breast mass classification using convolutional neural networks, radiomics features, and machine learning. The study examined model fusion and explainability-based evaluation for breast imaging analysis.",

      // Add research preview when available
      image:
        "assets\\docs\\project\\image\\Breast Mass Classification with Deep Learning.png",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 07. EEG-EMG — HUMAN FATIGUE DETECTION
    // ========================================================
    {
      label: "AURORA",

      title:
        "Multimodal Machine Learning for Breast Cancer Classification Using the AURORA Dataset",

      description:
        "Evaluated breast cancer classification approaches using the AURORA metastatic breast cancer multiomics dataset, examining clinical information, image-derived features, and deep-learning methods for predictive analysis.",

      // Add research preview when available
      image: "",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 08. DIABETES-ML — DIABETES PREDICTION
    // ========================================================

    {
      label: "DIABETES-ML",

      title:
        "Benchmarking Large Language Models for Diabetes Mellitus Prediction: A Comparative Analysis Across Multicenter Datasets",

      description:
        "Investigated the application of large language models to diabetes mellitus prediction using datasets from multiple medical centers, focusing on comparative evaluation of predictive performance across different clinical data sources.",

      // Add research preview when available
      image: "",

      // Document access
      buttonText: "Request Presentation",
    },

    // ========================================================
    // 10. AGRI-AI — CROP-WEED IMAGE CLASSIFICATION
    // ========================================================

    {
      label: "AGRI-AI",

      title: "Crop–Weed Image Classification Using Inception V3",

      description:
        "Developed a transfer-learning system for binary crop and weed image classification using pretrained Inception V3 features with Softmax, SVM, Random Forest, and Decision Tree classifiers. Random Forest achieved 93.4% validation accuracy and a 96.0% F1-score. The selected model was integrated into a Flask-based web application.",

      // Undergraduate final-year project defense preview
      image:
        "assets/docs/project/image/Weed_Identification_Defense_page-0001.jpg",

      // Document access
      buttonText: "Request Presentation",
    },
  ],

  /* ==========================================================
     PUBLICATIONS — ACADEMIC RESEARCH OUTPUTS

     PURPOSE:
     Display completed conference presentations and
     current journal manuscript status.

     LAST UPDATED:
     December 17, 2026

     IMPORTANT:
     - Preserve the original publication titles.
     - Preserve author information.
     - Reflect completed conference presentations.
     - Do not classify submitted manuscripts as published.
     ========================================================== */

  publications: [
    // ========================================================
    // 01. NTCIR-19 — TOKYO PRESENTATION COMPLETED
    // ========================================================

    {
      title:
        "IMNTPU at NTCIR-19 MedNLP-CALL: Multilingual Emergency Call Triage and Summarization with Hybrid NLP Strategies",

      description:
        "Najeeb Ullah, Wen-Ze Chen, and Min-Yuh Day. Presented at NTCIR-19, Tokyo, Japan, December 8–10, 2026.",

      status: "Conference Paper — Presented",
    },

    // ========================================================
    // 02. TAAI 2026 — ORAL PRESENTATION COMPLETED
    // ========================================================

    {
      title:
        "A Compact and Biologically Reproducible Transcriptomic Signature for Cross Cohort LUAD and LUSC Classification",

      description:
        "Muhammad Hussain, Najeeb, Hussain Abbas, and Quang Thai Ho. Presented at TAAI 2026, November 20–21, 2026.",

      status: "Conference Paper — Presented",
    },

    // ========================================================
    // 03. ICIM 2026 — CONFERENCE PRESENTATION COMPLETED
    // ========================================================

    {
      title:
        "A Clinically Interpretable Framework for Quantitative Marginal Bone Loss Assessment Using Anatomical Keypoint Modeling in Panoramic Radiographs",

      description:
        "Min-Yuh Day, Vidhya Nataraj, Thi Khanh Linh Tran, Wen-Ze Chen, Najeeb Ullah, et al. Manuscript submitted to Medical Image Analysis.",

      status: "Journal Manuscript — Submitted",
    },

    // ========================================================
    // 04. MEDICAL IMAGE ANALYSIS — SUBMITTED MANUSCRIPT
    // ========================================================
    {
      title:
        "Integrating Supervised and In-Context Learning for Medical Dialogue: Triage Classification and Clinical Summarization",

      description:
        "Wen-Ze Chen, Najeeb Ullah, and Min-Yuh Day. Presented at the 37th International Conference on Information Management (ICIM 2026), May 16, 2026.",

      status: "Conference Paper — Presented",
    },
  ],

  /* ==========================================================
     CONFERENCES & PRESENTATIONS

     PURPOSE:
     Store academic conference participation,
     oral presentations, and poster presentations.

     FEATURES:
     01. Six conference records
     02. Updated presentation completion statuses
     03. Existing presentation and poster preview images
     04. Email-based document requests
     05. No public PDF links in this data array
     06. Support for thank-you messages in the renderer

     LAST UPDATED:
     December 17, 2026

     PRIVACY:
     Research presentation files will be shared
     individually upon request.

     NOTE:
     Removing PDF links does not remove previously
     published documents from public GitHub hosting.
     ========================================================== */

  conferences: [
    // ========================================================
    // 01. NTCIR-19 & EVIA 2026
    // Tokyo, Japan — Completed Conference Presentation
    // ========================================================

    {
      year: 2026,

      label: "NTCIR-19",

      title: "NTCIR-19 Conference & EVIA 2026 — NII, Tokyo, Japan",

      description:
        "Presented the IMNTPU research contribution on multilingual emergency call triage classification and clinical summarization using hybrid natural language processing strategies.",

      date: "December 8–10, 2026 · Tokyo, Japan",

      status: "Completed — Conference Presentation",

      presentationType: "Conference Presentation",

      // Existing conference presentation/poster preview
      image:
        "assets/docs/conferences/image/NTCIR19-MedNLP-CALL-Poster-IMNTPU_page-0001.jpg",

      // Email-based access
      documentType: "Conference Presentation Materials",

      buttonText: "Request Conference Materials",
    },

    // ========================================================
    // 02. TAAI 2026
    // New Taipei City, Taiwan — Completed Oral Presentation
    // ========================================================

    {
      year: 2026,

      label: "TAAI 2026",

      title:
        "31st International Conference on Technologies and Applications of Artificial Intelligence — New Taipei City, Taiwan",

      description:
        "Presented research on a compact and biologically reproducible transcriptomic signature for cross-cohort lung adenocarcinoma and lung squamous cell carcinoma classification.",

      date: "November 20–21, 2026 · New Taipei City, Taiwan",

      status: "Completed — Oral Presentation",

      presentationType: "Oral Presentation",

      presenter: "Najeeb Ullah",

      // Updated TAAI 2026 presentation cover
      image:
        "assets/docs/conferences/image/TAAI 2026 LUAD and LUSC Signature Presentation.png",

      // Email-based access
      documentType: "Oral Presentation Slides",

      buttonText: "Request Presentation",
    },

    // ========================================================
    // 03. USTP 2026
    // Oral Presentation — Dental Implant Research
    // ========================================================

    {
      year: 2026,

      label: "USTP 2026 — Oral",

      title:
        "2026 University System of Taipei Joint Conference on Academic Research Achievements",

      description:
        "Presented collaborative research titled 'Development of a Deep Learning for Dental Implant Detection in Panoramic Radiographs,' examining deep-learning approaches for dental implant analysis.",

      date: "June 18, 2026 · National Taipei University, Taiwan",

      status: "Completed — Oral Presentation",

      presentationType: "Oral Presentation",

      // Existing oral presentation preview
      image:
        "assets/docs/conferences/image/2026_Slides_Development_of_a_Deep_Learning_for_Dental_Implant_Detection_in_Panoramic_Radiographs_20260618_page-0001.jpg",

      // Email-based access
      documentType: "Oral Presentation Slides",

      buttonText: "Request Presentation",
    },

    // ========================================================
    // 04. USTP 2026
    // Poster Presentation — Dental Implant Research
    // ========================================================

    {
      year: 2026,

      label: "USTP 2026 — Poster",

      title:
        "2026 University System of Taipei Academic Research Achievement Exhibition",

      description:
        "Presented a collaborative research poster on deep-learning-based dental implant detection and anatomical keypoint modeling for marginal bone loss assessment in panoramic radiographs.",

      date: "June 18, 2026 · National Taipei University, Taiwan",

      status: "Completed — Poster Presentation",

      presentationType: "Poster Presentation",

      // Existing research poster preview
      image: "assets/docs/conferences/image/Poster_image.jpg",

      // Email-based access
      documentType: "Research Poster",

      buttonText: "Request Research Poster",
    },

    // ========================================================
    // 05. ICIM 2026
    // Conference Presentation and Award Consideration
    // ========================================================

    {
      year: 2026,

      label: "ICIM 2026",

      title:
        "37th International Conference on Information Management — National Taipei University of Technology, Taiwan",

      description:
        "Presented research on integrating supervised and in-context learning for medical dialogue triage classification and clinical summarization. The paper was selected for Best Paper Award consideration.",

      date: "May 16, 2026 · Taipei, Taiwan",

      status: "Completed — Conference Presentation",

      presentationType: "Conference Presentation",

      awardStatus: "Best Paper Award Consideration",

      // Existing conference presentation preview
      image:
        "assets/docs/conferences/image/ICIM 2026_slides_WenZe Chen, Najeeb Ulah_Integrating Supervised and In-Context Learning for Medical Dialogue Triage Classification and Clinical Summarization_page-0001.jpg",

      // Email-based access
      documentType: "Conference Presentation Slides",

      buttonText: "Request Presentation",
    },

    // ========================================================
    // 06. ICIM 2025
    // Conference Participation
    // ========================================================

    {
      year: 2025,

      label: "ICIM 2025",

      title:
        "36th International Conference on Information Management — National Taipei University, Taiwan",

      description:
        "Participated in the international conference hosted by National Taipei University, engaging with researchers on artificial intelligence, data science, and smart healthcare applications.",

      date: "May 2025 · National Taipei University, Taiwan",

      status: "Completed — Conference Participation",

      presentationType: "Conference Participation",

      // Existing conference photograph
      image: "assets/images/conferences/ICIM2025.jpeg",

      // No associated presentation document
      documentType: "Conference Information",

      buttonText: "Contact About Conference",
    },
  ],

  /* ==========================================================
   AWARDS & PROFESSIONAL CERTIFICATIONS

   PURPOSE:
   Store academic awards and professional credentials.

   DISPLAY:
   - Certificate or award preview
   - Official title
   - Issuing institution
   - Date
   - Email-based document request

   PRIVACY:
   The recognition renderer will not display direct PDF
   download links. Certificate information is retained
   in the data for future updates.

   RECORDS:
   - 3 unique awards
   - 14 professional certifications
   ========================================================== */

  recognition: [
    // ========================================================
    // HONORS & AWARDS (3)
    // ========================================================

    // 01. FALCON AWARD
    {
      year: 2026,
      type: "award",
      label: "Academic Excellence",

      title: "Falcon Award (國立臺北大學飛鳶獎)",

      institution: "National Taipei University, Taiwan",

      date: "May 2026",

      description:
        "Recognized for outstanding academic performance, achieving a 93% average across two semesters.",

      tags: [
        "Academic Excellence",
        "Outstanding Performance",
        "University Recognition",
      ],

      image: "assets/images/conferences_awards/Images/falcon-award-preview.png",

      file: "assets/images/conferences_awards/Best academic performance award.pdf",

      buttonText: "Request Award Document",
    },

    // 02. ICIM 2026 RESEARCH RECOGNITION
    {
      year: 2026,
      type: "award",
      label: "Conference Recognition",

      title: "ICIM 2026 Research Recognition",

      institution: "37th International Conference on Information Management",

      date: "May 2026",

      description:
        "Received conference recognition for research on supervised and in-context learning for medical dialogue.",

      tags: ["Best Presentation", "Research Excellence", "Conference Award"],

      image:
        "assets/images/conferences_awards/Images/icim-best-presentation-preview.png",

      file: "assets/images/conferences_awards/ICIM2026 Conference Best presentation ce.pdf",

      buttonText: "Request Award Document",
    },

    // 05. NVIDIA — LLM APPLICATIONS
    {
      year: 2026,
      type: "certificate",
      label: "Large Language Models",

      title: "Building LLM Applications With Prompt Engineering",

      institution: "NVIDIA",

      date: "April 16, 2026",

      description:
        "Certificate of Competency awarded by NVIDIA for demonstrating competence in completing Building LLM Applications With Prompt Engineering.",

      tags: ["Large Language Models", "Prompt Engineering", "Generative AI"],

      image:
        "assets/images/conferences_awards/Images/NVIDIA_LLM_Certificate.png",

      // No direct PDF download
      file: "",

      credentialUrl:
        "https://learn.nvidia.com/certificates?id=n_AdM9eUS0qFBvV-uGebPQ",

      buttonText: "Request Certificate",
    },

    // ========================================================
    // PROFESSIONAL CERTIFICATIONS (14)
    // ========================================================

    // 04. ANTHROPIC — AI FLUENCY
    {
      year: 2026,
      type: "certificate",
      label: "AI Literacy",

      title: "AI Fluency: Framework & Foundations",

      institution: "Anthropic Education",

      date: "June 2026",

      description:
        "Completed training focused on AI literacy and the effective, responsible use of artificial intelligence tools.",

      tags: ["AI Literacy", "Generative AI", "Responsible AI"],

      image: "assets/images/conferences_awards/Images/Ai flunty_page-0001.jpg",

      file: "assets/images/conferences_awards/Ai flunty.pdf",

      buttonText: "Request Certificate",
    },

    // 06. GOOGLE CLOUD — GENERATIVE AI
    {
      year: 2025,
      type: "certificate",
      label: "Generative AI",

      title: "Introduction to Generative AI",

      institution: "Google Cloud Skills Boost",

      date: "November 2025",

      description:
        "Completed introductory training in generative AI concepts, foundation models, and their practical applications.",

      tags: ["Generative AI", "Foundation Models", "AI Fundamentals"],

      credentialId: "J2BXS0RUB7FX",

      image:
        "assets/images/conferences_awards/Images/Introduction to Generative AI.png",

      file: "",

      buttonText: "Request Certificate",
    },

    // 07. MICROSOFT — PROMPT ENGINEERING
    {
      year: 2025,
      type: "certificate",
      label: "Prompt Engineering",

      title: "Introduction to Prompt Engineering with GitHub Copilot",

      institution: "Microsoft",

      date: "November 2025",

      description:
        "Completed training in prompt engineering techniques and the use of GitHub Copilot for AI-assisted software development.",

      tags: ["Prompt Engineering", "GitHub Copilot", "AI-Assisted Development"],

      credentialId: "9376632",

      image:
        "assets/images/conferences_awards/Images/Introduction to Prompt Engineering with GitHub Copilot.png",

      file: "",

      buttonText: "Request Certificate",
    },

    // 08. UDEMY — PYTHON PROGRAMMING
    {
      year: 2025,
      type: "certificate",
      label: "Python Programming",

      title: "100 Days of Code: The Complete Python Pro Bootcamp",

      institution: "Udemy",

      date: "November 2025",

      description:
        "Completed practical Python programming training covering automation, application development, and programming fundamentals.",

      tags: ["Python Programming", "Software Development", "Automation"],

      credentialId: "UC-48e10d89-e6d8-49f7-ae54-e1822dcec3f7",

      image:
        "assets/images/conferences_awards/Images/100Days of code cartificate.jpg",

      file: "assets/images/conferences_awards/100Days of code cartificate.pdf",

      buttonText: "Request Certificate",
    },

    // 09. MICROSOFT — AZURE COMPUTER VISION
    {
      year: 2025,
      type: "certificate",
      label: "Computer Vision",

      title: "Build a Computer Vision App with Azure Cognitive Services",

      institution: "Microsoft",

      date: "October 2025",

      description:
        "Completed training in developing computer vision applications using Microsoft Azure Cognitive Services.",

      tags: ["Computer Vision", "Microsoft Azure", "Image Analysis"],

      credentialId: "VCRPYS93YSPH",

      image:
        "assets/images/conferences_awards/Images/Build a computer vision app with Azure Cognitive Services.png",

      file: "",

      buttonText: "Request Certificate",
    },

    // 10. OCCUPATIONAL SAFETY TRAINING
    {
      year: 2025,
      type: "certificate",
      label: "Occupational Safety",

      title: "General Occupational Safety and Health Training Course",

      institution: "OSHAcademy Safety and Health Training",

      date: "June 2025",

      description:
        "Completed occupational safety and health training covering workplace hazards, safety procedures, and risk prevention.",

      tags: ["Occupational Safety", "Workplace Safety", "Risk Prevention"],

      credentialId: "F800000246",

      // Confirm this preview matches the named credential
      image:
        "assets/images/conferences_awards/Images/職員安全衛生教育訓練_RA0536.jpg",

      file: "assets/images/conferences_awards/職員安全衛生教育訓練_RA0536.pdf",

      buttonText: "Request Certificate",
    },

    // 11. NVIDIA — GENERATIVE AI EXPLAINED
    {
      year: 2025,
      type: "certificate",
      label: "Generative AI",

      title: "Generative AI Explained",

      institution: "NVIDIA",

      date: "May 2025",

      description:
        "Completed foundational training in generative AI, including diffusion models, transformers, large language models, and practical applications.",

      tags: ["Generative AI", "Deep Learning", "Large Language Models"],

      image: "",
      file: "",

      buttonText: "Request Certificate",
    },

    // 12. ACADEMIC RESEARCH ETHICS
    {
      year: 2025,
      type: "certificate",
      label: "Research Ethics",

      title: "Academic Research Ethics Education",

      institution:
        "Center for Taiwan Academic Research Ethics Education (AREE)",

      date: "May 2025",

      description:
        "Completed six hours of research ethics education covering academic integrity, plagiarism, data management, informed consent, and responsible research.",

      tags: ["Research Ethics", "Academic Integrity", "Responsible Research"],

      credentialId: "P114028481",

      image:
        "assets/images/conferences_awards/Images/ethics cartificate_page-0002.jpg",

      file: "assets/images/conferences_awards/ethics cartificate.pdf",

      buttonText: "Request Certificate",
    },

    // 13. HTML & CSS WEB DEVELOPMENT
    {
      year: 2023,
      type: "certificate",
      label: "Web Development",

      title: "Build a Webpage with HTML and CSS",

      institution: "Board Infinity",

      date: "July 2023",

      description:
        "Completed foundational web development training focused on HTML structure, CSS styling, and webpage design.",

      tags: ["HTML", "CSS", "Web Development"],

      credentialId: "U6WC683JM3KZ",

      image:
        "assets/images/conferences_awards/Images/Build a Webpage with HTML and CSS.png",

      file: "",

      buttonText: "Request Certificate",
    },

    // 14. PYTHON DATA ANALYSIS
    {
      year: 2022,
      type: "certificate",
      label: "Data Analysis",

      title: "Advanced Python for Data Analysis Using Pandas",

      institution: "Learn.MachineLearning",

      date: "August 2022",

      description:
        "Completed training in data preparation, manipulation, and analysis using Python and the Pandas library.",

      tags: ["Python", "Pandas", "Data Analysis"],

      credentialId: "00005070",

      image: "assets/images/conferences_awards/Images/python data analysis.jpg",

      file: "",

      buttonText: "Request Certificate",
    },

    // 15. R PROGRAMMING
    {
      year: 2022,
      type: "certificate",
      label: "R Programming",

      title: "R Programming Language with Data Structures & Algorithms",

      institution: "Learn.MachineLearning",

      date: "August 2022",

      description:
        "Completed training in R programming fundamentals, data structures, algorithms, and computational problem-solving.",

      tags: ["R Programming", "Data Structures", "Algorithms"],

      credentialId: "00005069",

      image:
        "assets/images/conferences_awards/Images/ceritificate R programming.jpg",

      file: "",

      buttonText: "Request Certificate",
    },

    // 16. WORDPRESS
    {
      year: 2022,
      type: "certificate",
      label: "Content Management",

      title: "WordPress",

      institution: "DigiSkills.pk",

      date: "January 2022",

      description:
        "Completed training in WordPress website development, content management, and website customization.",

      tags: ["WordPress", "Content Management", "Web Development"],

      credentialId: "YQXSY2BXB",

      image:
        "assets/images/conferences_awards/Images/DigiSkillswordprs_Certificate_ YQXSY2BXB.jpg",

      file: "assets/images/conferences_awards/DigiSkillswordprs_Certificate_ YQXSY2BXB.pdf",

      buttonText: "Request Certificate",
    },

    // 17. ETHICAL HACKING TRAINING
    {
      year: 2021,
      type: "certificate",
      label: "Cybersecurity Training",

      title: "Certified Ethical Hacker (CEH) – Training Certificate",

      institution: "Pakistan Freelancing Training Program (PFTP)",

      date: "December 2021",

      description:
        "Completed cybersecurity training covering ethical hacking concepts, security vulnerabilities, and fundamental penetration-testing techniques.",

      tags: ["Cybersecurity", "Ethical Hacking", "Penetration Testing"],

      credentialId: "pftp375415722",

      image:
        "assets/images/conferences_awards/Images/CERTIFICATE - PFTP cyber.jpg",

      file: "assets/images/conferences_awards/CERTIFICATE - PFTP cyber.pdf",

      buttonText: "Request Certificate",
    },

    // 18. GRAPHIC DESIGN
    {
      year: 2021,
      type: "certificate",
      label: "Graphic Design",

      title: "Graphic Designing",

      institution: "Pakistan Freelancing Training Program (PFTP)",

      date: "December 2021",

      description:
        "Completed practical training in graphic design principles, digital visual communication, and design tools.",

      tags: ["Graphic Design", "Visual Communication", "Digital Design"],

      credentialId: "pftp375415722",

      image:
        "assets/images/conferences_awards/Images/CERTIFICATE - PFTP design.jpg",

      file: "assets/images/conferences_awards/CERTIFICATE - PFTP design.pdf",

      buttonText: "Request Certificate",
    },
  ],

  /* ==========================================================
     MASTER'S COURSEWORK

     PURPOSE:
     Organize graduate-level coursework undertaken during
     the Master's program at National Taipei University.

     ORGANIZATION:
     Courses are grouped by academic semester:
       1 = First Semester
       2 = Second Semester
       3 = Third Semester
       4 = Fourth Semester

     DOCUMENTS:
     - PDF presentations and academic reports
     - PowerPoint presentation files
     - Course-related academic materials

     FUTURE UPDATES:
     Add courses and document paths as they become available.

     IMPORTANT:
     - Preserve the existing course structure.
     - Do not include courses not yet confirmed.
     - Keep document paths empty until files are added.
     ========================================================== */

  courses: [
    // ========================================================
    // SEMESTER 3 — HEALTHCARE INFORMATICS
    // ========================================================
    // ========================================================
    // FUTURE COURSE ENTRIES
    //
    // Copy the following structure when adding a course.
    // ========================================================
    /*
    {
      semester: "1",

      title: "Official Course Title (Course Code)",

      description:
        "Brief academic description of the course.",

      pdf: "assets/docs/courses/semester-1/course-name/slides.pdf",

      pptx: "assets/docs/courses/semester-1/course-name/slides.pptx",
    },
    */
  ],
};

// ============================================================================
// 02. SHARED DOM AND HTML HELPERS
// These utilities are used across cards, tags, sorting, and media placeholders.
// ============================================================================
const $ = (id) => document.getElementById(id);

const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,

    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

const tags = (items) =>
  (items || []).map((t) => '<span class="tag">' + esc(t) + "</span>").join("");

const sort = (items, mode) =>
  [...items].sort((a, b) =>
    mode === "oldest" ? a.year - b.year : b.year - a.year,
  );

const media = (label, note) =>
  '<div class="media"><strong>' +
  esc(label) +
  "</strong><small>" +
  esc(note) +
  "</small></div>";

// ============================================================================
// 03. SECTION RENDERERS
// Each function populates an existing HTML container with the corresponding data.
// ============================================================================
// Education cards include photographs and retain their original pagination.
function renderEducation(mode = "newest") {
  const sortedEducation = sort(data.education, mode);

  $("education-list").innerHTML = sortedEducation

    .map(
      (item) => `

      <article class="card education-card">



        <!-- Education photograph -->

        <div class="media education-media">

          <img

            src="${esc(item.image)}"

            alt="${esc(item.institution)}"

            class="education-image"

            loading="lazy"

          >

        </div>



        <!-- Education information -->

        <div class="card-body">

          <h3>${esc(item.title)}</h3>



          <p class="education-institution">

            ${esc(item.institution)}

          </p>



          <p>${esc(item.description)}</p>

        </div>



        <!-- Education period -->

        <div class="card-foot">

          ${esc(item.date)}

        </div>



      </article>

    `,
    )

    .join("");

  // Preserve the existing pagination functionality
  paginate("education");
}

// Experience timeline and associated research skill tags.
function renderExperience() {
  $("experience-list").innerHTML = data.experience

    .map(
      (x) =>
        '<article class="job"><span class="date">' +
        esc(x.date) +
        "</span><h3>" +
        esc(x.position) +
        '</h3><p class="organization">' +
        esc(x.institution) +
        "</p><p>" +
        esc(x.description) +
        "</p>" +
        tags(x.tags) +
        "</article>",
    )

    .join("");
}

/* ==========================================================
   RESEARCH PROJECT CARD RENDERING

   PURPOSE:
   Display research projects with images, descriptions,
   and email-based presentation requests.

   FEATURES:
   01. Project preview image
   02. Research title
   03. Research description
   04. No technical keyword badges
   05. Request Presentation button
   06. Prefilled email to the portfolio owner
   07. Thank-you message after clicking the button

   IMPORTANT:
   - Project order remains unchanged.
   - Project count remains unchanged.
   - Existing pagination is handled separately.
   - No direct PDF links are displayed.
   - Email submission is not confirmed by the website.
   ========================================================== */

function renderResearch() {
  // ========================================================
  // 01. RESEARCH PROJECT CONTAINER
  // ========================================================

  const container = $("research-list");

  if (!container) return;

  // ========================================================
  // 02. CONTACT EMAIL
  // ========================================================

  const contactEmail = "nuhm410@gmail.com";

  // ========================================================
  // 03. RENDER ALL RESEARCH PROJECTS
  // ========================================================

  container.innerHTML = data.research
    .map((x) => {
      // ----------------------------------------------------
      // 03.1 PROJECT IMAGE
      //
      // If image is available:
      //   Display the actual research preview.
      //
      // Otherwise:
      //   Keep the original placeholder.
      // ----------------------------------------------------

      const researchMedia = x.image
        ? `
          <div class="media research-media">

            <img
              src="${esc(x.image)}"
              alt="${esc(x.title)} research preview"
              class="research-image"
              loading="lazy"
            >

          </div>
        `
        : media(x.label, "Research figure coming soon");

      // ----------------------------------------------------
      // 03.2 EMAIL REQUEST SUBJECT
      // ----------------------------------------------------

      const emailSubject = `Research Presentation Request - ${x.title}`;

      // ----------------------------------------------------
      // 03.3 PROFESSIONAL PREFILLED EMAIL BODY
      //
      // Visitors can personalize the message before sending.
      // ----------------------------------------------------

      const emailBody = [
        "Dear Najeeb Ullah,",
        "",
        "I hope this email finds you well.",
        "",
        "I recently visited your academic portfolio and was interested in your research project entitled:",
        "",
        `"${x.title}"`,
        "",
        "I would appreciate it if you could kindly share the research presentation or any related materials that are available for academic reference.",
        "",
        "Thank you for your time and consideration. I look forward to hearing from you.",
        "",
        "Best regards,",
        "[Your Full Name]",
        "[University / Institution]",
        "[Academic Position / Affiliation]",
      ].join("\n");

      // ----------------------------------------------------
      // 03.4 CREATE EMAIL REQUEST LINK
      // ----------------------------------------------------

      const emailLink =
        `mailto:${contactEmail}` +
        `?subject=${encodeURIComponent(emailSubject)}` +
        `&body=${encodeURIComponent(emailBody)}`;

      // ----------------------------------------------------
      // 03.5 REQUEST PRESENTATION BUTTON
      //
      // Clicking the button:
      // 01. Opens the visitor's email application.
      // 02. Displays a short thank-you message.
      //
      // IMPORTANT:
      // This does not confirm that the email was sent.
      // ----------------------------------------------------

      const researchButton = `
        <a
          href="${esc(emailLink)}"
          class="research-document-button"
          title="Request Research Presentation"
          data-research-request
        >
          Request Presentation
        </a>

        <div
          class="document-request-message"
          hidden
          role="status"
        >
          <strong>
            Thank you for your interest!
          </strong>

          <p>
            Please review and send the prepared email
            to complete your request.
          </p>
        </div>
      `;

      // ----------------------------------------------------
      // 03.6 COMPLETE RESEARCH PROJECT CARD
      //
      // Display:
      // 01. Project preview image
      // 02. Official research title
      // 03. Request Presentation button
      // 04. Thank-you message after clicking
      //
      // Research descriptions and keyword badges are hidden.
      // ----------------------------------------------------

      return `
        <article class="card research-card">

          <!-- Project preview image -->
          ${researchMedia}

          <!-- Research project information -->
          <div class="card-body">

            <!-- Official research title -->
            <h3>
              ${esc(x.title)}
            </h3>

            <!-- Bottom-aligned request button -->
            <div class="research-actions">

              ${researchButton}

            </div>

          </div>

        </article>
      `;
    })
    .join("");

  // ========================================================
  // 04. SHOW THANK-YOU MESSAGE WHEN BUTTON IS CLICKED
  //
  // Event delegation works for all research cards.
  // Prevents duplicate event listeners if re-rendered.
  // ========================================================

  if (!container.dataset.requestHandlerAttached) {
    container.addEventListener("click", (event) => {
      const button = event.target.closest("[data-research-request]");

      if (!button || !container.contains(button)) {
        return;
      }

      // Find this project's request area.
      const actions = button.closest(".research-actions");

      if (!actions) return;

      // Find its thank-you message.
      const message = actions.querySelector(".document-request-message");
      // Hide the request button after clicking.
      button.hidden = true;

      // Show the thank-you message in its place.
      if (message) {
        message.hidden = false;
      }

      // Do not call event.preventDefault().
      // The mailto link should open the email application.
    });

    // Ensure this listener is registered only once.
    container.dataset.requestHandlerAttached = "true";
  }
}

/* ==========================================================
   PUBLICATION CARD RENDERING

   PURPOSE:
   Display publication titles, descriptions,
   and current manuscript statuses.

   IMPORTANT:
   This function preserves your existing publication
   layout and behavior.
   ========================================================== */

function renderPublications() {
  $("publications-list").innerHTML = data.publications

    .map(
      (x) =>
        '<article class="publication"><h3>' +
        esc(x.title) +
        "</h3><p>" +
        esc(x.description) +
        '</p><span class="tag">' +
        esc(x.status) +
        "</span></article>",
    )

    .join("");
}

/* ==========================================================
   01. CONFERENCE CARD RENDERING

   PURPOSE:
   Display academic conferences and presentations using
   compact cards and email-based document requests.

   FEATURES:
   01. Conference image or placeholder
   02. Full conference title
   03. Conference date and location
   04. Email-based document request button
   05. Professional prefilled email message
   06. Short thank-you message after clicking
   07. Bottom-aligned request buttons
   08. Existing sorting preserved

   HIDDEN FROM CARDS:
   - Long conference descriptions
   - Presentation type badges
   - Conference status badges
   - Award consideration badges

   IMPORTANT:
   - Conference information remains in data.conferences.
   - Existing pagination is handled separately.
   - No direct PDF links are displayed.
   - Clicking a request button does not confirm email delivery.
   ========================================================== */

function renderConferences(mode = "newest") {
  // ========================================================
  // 01. SORT CONFERENCE RECORDS
  // Preserve the original sorting functionality.
  // ========================================================

  const items = sort(data.conferences, mode);

  // ========================================================
  // 02. CONFERENCE CONTAINER
  // ========================================================

  const container = $("conferences-list");

  if (!container) return;

  // ========================================================
  // 03. CONTACT EMAIL
  // ========================================================

  const contactEmail = "nuhm410@gmail.com";

  // ========================================================
  // 04. RENDER CONFERENCE CARDS
  // ========================================================

  container.innerHTML = items
    .map((x) => {
      // ----------------------------------------------------
      // 04.1 CONFERENCE IMAGE
      //
      // Display the existing photograph or presentation
      // preview. Otherwise, show the original placeholder.
      // ----------------------------------------------------

      const conferenceMedia = x.image
        ? `
          <div class="media conference-media">

            <img
              src="${esc(x.image)}"
              alt="${esc(x.label)} presentation preview"
              class="conference-image"
              loading="lazy"
            >

          </div>
        `
        : media(x.label, "Conference image coming soon");

      // ----------------------------------------------------
      // 04.2 DOCUMENT TYPE
      //
      // Use the document type already defined in the
      // conferences array.
      // ----------------------------------------------------

      const documentType = x.documentType || "Conference Materials";

      // ----------------------------------------------------
      // 04.3 EMAIL SUBJECT
      // ----------------------------------------------------

      const emailSubject = `${documentType} Request - ${x.label}`;

      // ----------------------------------------------------
      // 04.4 PROFESSIONAL PREFILLED EMAIL BODY
      //
      // Visitors can personalize the message before sending.
      // ----------------------------------------------------

      const emailBody = [
        "Dear Najeeb Ullah,",
        "",
        "I hope this email finds you well.",
        "",
        "I recently visited your academic portfolio and was interested in the following conference:",
        "",
        x.title,
        "",
        `Conference date: ${x.date}`,
        "",
        `I would appreciate it if you could kindly share the ${documentType.toLowerCase()} or any related materials available for academic reference.`,
        "",
        "Thank you for your time and consideration. I look forward to hearing from you.",
        "",
        "Best regards,",
        "[Your Full Name]",
        "[University / Institution]",
        "[Academic Position / Affiliation]",
      ].join("\n");

      // ----------------------------------------------------
      // 04.5 CREATE EMAIL REQUEST LINK
      //
      // Opens the visitor's default email application.
      // ----------------------------------------------------

      const emailLink =
        `mailto:${contactEmail}` +
        `?subject=${encodeURIComponent(emailSubject)}` +
        `&body=${encodeURIComponent(emailBody)}`;

      // ----------------------------------------------------
      // 04.6 REQUEST BUTTON AND THANK-YOU MESSAGE
      //
      // No PDFs are opened or downloaded directly.
      // ----------------------------------------------------

      const conferenceButton = `
        <a
          href="${esc(emailLink)}"
          class="conference-document-button"
          title="${esc(x.buttonText || "Request Conference Materials")}"
          data-conference-request
        >
          ${esc(x.buttonText || "Request Conference Materials")}
        </a>

        <div
          class="document-request-message"
          hidden
          role="status"
        >
          <strong>
            Thank you for your interest!
          </strong>

          <p>
            Please review and send the prepared email
            to complete your request.
          </p>
        </div>
      `;

      // ----------------------------------------------------
      // 04.7 COMPLETE CONFERENCE CARD
      //
      // Display only:
      // - Conference preview
      // - Conference title
      // - Date and location
      // - Request button
      // ----------------------------------------------------

      return `
        <article class="card conference-card">

          <!-- Conference image or presentation preview -->
          ${conferenceMedia}

          <!-- Conference information -->
          <div class="card-body">

            <!-- Official conference title -->
            <h3>
              ${esc(x.title)}
            </h3>

            <!-- Conference date and location -->
            <p class="conference-date">
              ${esc(x.date)}
            </p>

            <!-- Bottom-aligned request button -->
            <div class="conference-actions">

              ${conferenceButton}

            </div>

          </div>

        </article>
      `;
    })
    .join("");

  // ========================================================
  // 05. THANK-YOU MESSAGE EVENT HANDLER
  //
  // Event delegation works after re-rendering and sorting.
  // Avoids registering duplicate event listeners.
  // ========================================================

  if (!container.dataset.requestHandlerAttached) {
    container.addEventListener("click", (event) => {
      // Identify the request button.
      const button = event.target.closest("[data-conference-request]");

      if (!button || !container.contains(button)) {
        return;
      }

      // Find the request area in the selected card.
      const actions = button.closest(".conference-actions");

      if (!actions) return;

      // Find its thank-you message.
      const message = actions.querySelector(".document-request-message");

      // Display the message.
      // Hide the request button after clicking.
      button.hidden = true;

      // Show the thank-you message in its place.
      if (message) {
        message.hidden = false;
      }

      // Do not use event.preventDefault().
      // Allow the mailto link to open normally.
      //
      // IMPORTANT:
      // This confirms only that the visitor clicked
      // the button, not that an email was successfully sent.
    });

    // Prevent duplicate listeners on later renders.
    container.dataset.requestHandlerAttached = "true";
  }
}

/* ==========================================================
   02. CERTIFICATIONS AND AWARDS CARD RENDERING

   PURPOSE:
   Display awards and professional certifications using
   the same compact layout as Research Projects and
   Conferences.

   FEATURES:
   01. Certificate or award preview image
   02. Official credential or award title
   03. Issuing institution
   04. Certificate or award date
   05. Email-based document request
   06. Professional prefilled email
   07. Short thank-you message after clicking
   08. Bottom-aligned request buttons
   09. Existing filtering preserved

   HIDDEN FROM CARDS:
   - Descriptions
   - Technical keyword tags
   - Credential IDs

   FILTER OPTIONS:
   - all
   - award
   - certificate

   IMPORTANT:
   - Existing record order is preserved.
   - Existing pagination remains separate.
   - No direct PDF download links are displayed.
   - Clicking a request button does not confirm delivery.
   ========================================================== */

function renderRecognition(type = "all") {
  // ========================================================
  // 01. FILTER AWARDS AND CERTIFICATIONS
  // ========================================================

  const items = data.recognition.filter(
    (x) => type === "all" || x.type === type,
  );

  // ========================================================
  // 02. GET RECOGNITION CONTAINER
  // ========================================================

  const container = $("recognition-list");

  if (!container) return;

  // ========================================================
  // 03. HANDLE EMPTY CATEGORY
  // ========================================================

  if (!items.length) {
    container.innerHTML = `
      <p class="empty">
        No verified items added to this category yet.
      </p>
    `;

    return;
  }

  // ========================================================
  // 04. CONTACT EMAIL
  // ========================================================

  const contactEmail = "nuhm410@gmail.com";

  // ========================================================
  // 05. RENDER AWARD AND CERTIFICATE CARDS
  // ========================================================

  container.innerHTML = items
    .map((x) => {
      // ----------------------------------------------------
      // 05.1 CERTIFICATE OR AWARD PREVIEW IMAGE
      //
      // Display the actual image when available.
      // Otherwise, retain the original placeholder.
      // ----------------------------------------------------

      const certificateMedia = x.image
        ? `
          <div class="media certificate-media">

            <img
              src="${esc(x.image)}"
              alt="${esc(x.title)} preview"
              class="certificate-image"
              loading="lazy"
            >

          </div>
        `
        : media(x.label || x.type, "Certificate image coming soon");

      // ----------------------------------------------------
      // 05.2 IDENTIFY DOCUMENT TYPE
      // ----------------------------------------------------

      const documentType =
        x.type === "award" ? "Award Document" : "Certificate";

      // ----------------------------------------------------
      // 05.3 REQUEST BUTTON TEXT
      // ----------------------------------------------------

      const buttonText =
        x.buttonText ||
        (x.type === "award" ? "Request Award Document" : "Request Certificate");

      // ----------------------------------------------------
      // 05.4 EMAIL SUBJECT
      // ----------------------------------------------------

      const emailSubject = `${documentType} Request - ${x.title}`;

      // ----------------------------------------------------
      // 05.5 PROFESSIONAL PREFILLED EMAIL BODY
      //
      // Visitors may edit their name and affiliation.
      // ----------------------------------------------------

      const emailBody = [
        "Dear Najeeb Ullah,",
        "",
        "I hope this email finds you well.",
        "",
        "I recently visited your academic portfolio and was interested in the following credential or recognition:",
        "",
        x.title,
        "",
        `Issuing institution: ${x.institution || "Not specified"}`,
        `Date: ${x.date || "Not specified"}`,
        "",
        `I would appreciate it if you could kindly share a copy of the ${documentType.toLowerCase()}, if available, for academic reference.`,
        "",
        "Thank you for your time and consideration. I look forward to hearing from you.",
        "",
        "Best regards,",
        "[Your Full Name]",
        "[University / Institution]",
        "[Academic Position / Affiliation]",
      ].join("\n");

      // ----------------------------------------------------
      // 05.6 GENERATE EMAIL REQUEST LINK
      // ----------------------------------------------------

      const emailLink =
        `mailto:${contactEmail}` +
        `?subject=${encodeURIComponent(emailSubject)}` +
        `&body=${encodeURIComponent(emailBody)}`;

      // ----------------------------------------------------
      // 05.7 REQUEST BUTTON AND THANK-YOU MESSAGE
      //
      // After clicking:
      // - The visitor's email application opens.
      // - The button is replaced with a short message.
      //
      // This does not confirm the email was sent.
      // ----------------------------------------------------

      const certificateRequest = `
        <a
          href="${esc(emailLink)}"
          class="certificate-download"
          title="${esc(buttonText)}"
          data-recognition-request
        >
          ${esc(buttonText)}
        </a>

        <div
          class="document-request-message"
          hidden
          role="status"
        >
          <strong>
            Thank you for your interest!
          </strong>

          <p>
            Please review and send the prepared email
            to complete your request.
          </p>
        </div>
      `;

      // ----------------------------------------------------
      // 05.8 COMPLETE CERTIFICATE OR AWARD CARD
      //
      // Display only:
      // - Certificate preview
      // - Official title
      // - Issuing institution
      // - Request button
      // - Date
      // ----------------------------------------------------

      return `
        <article class="card certificate-card">

          <!-- Certificate or award preview -->
          ${certificateMedia}

          <!-- Certificate or award information -->
          <div class="card-body">

            <!-- Official title -->
            <h3>
              ${esc(x.title)}
            </h3>

            <!-- Issuing institution -->
            <p class="certificate-institution">
              ${esc(x.institution || "")}
            </p>

            <!-- Bottom-aligned request area -->
            <div class="certificate-actions">

              ${certificateRequest}

            </div>

          </div>

          <!-- Certificate or award date -->
          <div class="card-foot">
            ${esc(x.date || "")}
          </div>

        </article>
      `;
    })
    .join("");

  // ========================================================
  // 06. THANK-YOU MESSAGE EVENT HANDLER
  //
  // Event delegation continues working after filtering
  // and re-rendering without duplicate listeners.
  // ========================================================

  if (!container.dataset.requestHandlerAttached) {
    container.addEventListener("click", (event) => {
      // Find the selected request button.
      const button = event.target.closest("[data-recognition-request]");

      if (!button || !container.contains(button)) {
        return;
      }

      // Find the request area.
      const actions = button.closest(".certificate-actions");

      if (!actions) return;

      // Find the thank-you message.
      const message = actions.querySelector(".document-request-message");

      // Replace the button with the thank-you message.
      if (message) {
        button.hidden = true;
        message.hidden = false;
      }

      // Allow the mailto link to open normally.
      // No email delivery confirmation is implied.
    });

    // Prevent registering duplicate event listeners.
    container.dataset.requestHandlerAttached = "true";
  }
}

/* ==========================================================
   03. MASTER'S COURSE CARD RENDERING

   PURPOSE:
   Display Master's courses by semester.

   DOCUMENT BEHAVIOR:
   - View PDF when x.pdf is available.
   - Download PPTX when x.pptx is available.
   - Display coming-soon text for missing documents.

   IMPORTANT:
   Semester filtering remains unchanged.
   ========================================================== */

function renderCourses(semester = "1") {
  // Filter courses by selected semester.
  const items = data.courses.filter(
    (x) => String(x.semester) === String(semester),
  );

  // Semester names.
  const names = {
    1: "Master's 1st Fall",
    2: "Master's 1st Spring",
    3: "Master's 2nd Fall",
    4: "Master's 2nd Spring",
  };

  // Display available course cards.
  $("course-list").innerHTML = items.length
    ? items
        .map((x) => {
          // PDF link.
          const pdfLink = x.pdf
            ? `
              <a
                href="${esc(encodeURI(x.pdf))}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View PDF ↗
              </a>
            `
            : `
              <span class="disabled">
                PDF coming soon
              </span>
            `;

          // PowerPoint download link.
          const pptLink = x.pptx
            ? `
              <p>
                <a
                  href="${esc(encodeURI(x.pptx))}"
                  download
                >
                  Download PPTX ↓
                </a>
              </p>
            `
            : `
              <span class="disabled">
                PowerPoint coming soon
              </span>
            `;

          // Render course card.
          return `
            <article class="card course-card">

              ${media("PPT / PDF", "Replace with slide preview")}

              <div class="card-body">

                <h3>
                  ${esc(x.title)}
                </h3>

                <p>
                  ${esc(x.description)}
                </p>

                ${pdfLink}

                ${pptLink}

              </div>

            </article>
          `;
        })
        .join("")
    : `
      <p class="empty">

        <strong>
          ${esc(names[semester] || "Selected Semester")}
        </strong>

        <br>

        Detailed course information, presentations, and learning materials will be available soon.

      </p>
    `;
}

// ============================================================================
// 04. THEME AND SUMMARY COUNTS
// The light/dark preference is stored in localStorage when available.
// ============================================================================
function setupTheme() {
  let mode = "light";

  try {
    mode = localStorage.getItem("najeeb-portfolio-theme") || "light";
  } catch {}

  document.documentElement.dataset.theme = mode;

  const button = $("theme-toggle");

  const refresh = () => {
    const isDark = document.documentElement.dataset.theme === "dark";

    button.textContent = isDark ? "☀" : "☾";

    button.setAttribute(
      "aria-label",

      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
  };

  refresh();

  button.addEventListener("click", () => {
    mode = mode === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = mode;

    try {
      localStorage.setItem("najeeb-portfolio-theme", mode);
    } catch {}

    refresh();
  });
}

// Calculate totals directly from portfolio data, including recognition types.
function renderTotals() {
  $("projects-total").textContent = data.research.length;

  $("publications-total").textContent = data.publications.length;

  $("conferences-total").textContent = data.conferences.length;

  $("certificates-total").textContent = data.recognition.filter(
    (x) => x.type === "certificate",
  ).length;

  $("awards-total").textContent = data.recognition.filter(
    (x) => x.type === "award",
  ).length;
}

// ============================================================================
// 05. CARD PAGINATION
// Change page sizes here if the site layout is revised in the future.
// ============================================================================
const pageConfig = {
  education: { size: 4 },

  research: { size: 3 },

  publications: { size: 5 },

  conferences: { size: 3 },

  recognition: { size: 3 },

  course: { size: 3 },
};

// Show one page of cards and attach previous/next/page-number handlers.
function paginate(section, page = 1) {
  const parent = $(section + "-list");

  const control = $(section + "-pagination");

  const items = Array.from(parent.children);

  const size = pageConfig[section].size;

  const count = Math.max(1, Math.ceil(items.length / size));

  const current = Math.min(Math.max(1, page), count);

  items.forEach((item, index) => {
    item.hidden = index < (current - 1) * size || index >= current * size;
  });

  if (count < 2) {
    control.innerHTML = "";

    return;
  }

  control.innerHTML =
    '<button class="page-arrow" type="button" data-go="' +
    (current - 1) +
    '" aria-label="Previous page" ' +
    (current === 1 ? "disabled" : "") +
    ">‹</button>" +
    Array.from(
      { length: count },

      (_, i) =>
        '<button class="page-dot ' +
        (i + 1 === current ? "active" : "") +
        '" type="button" data-go="' +
        (i + 1) +
        '" aria-label="Page ' +
        (i + 1) +
        '" ' +
        (i + 1 === current ? 'aria-current="page"' : "") +
        "></button>",
    ).join("") +
    '<button class="page-arrow" type="button" data-go="' +
    (current + 1) +
    '" aria-label="Next page" ' +
    (current === count ? "disabled" : "") +
    ">›</button>" +
    '<p class="page-info">Page ' +
    current +
    " of " +
    count +
    "</p>";

  control.querySelectorAll("button[data-go]").forEach((button) =>
    button.addEventListener("click", () => {
      const requested = Number(button.dataset.go);

      if (requested >= 1 && requested <= count) paginate(section, requested);
    }),
  );
}

// ============================================================================
// 06. FILTERS AND INTERACTIVE CONTROLS
// Bind controls without changing the card content or display order.
// ============================================================================
function initFilter(containerId, key, render) {
  const container = $(containerId);

  container.querySelectorAll("button").forEach((button) =>
    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b === button);

        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });

      render(button.dataset[key]);

      paginate(containerId === "recognition-filter" ? "recognition" : "course");
    }),
  );

  container

    .querySelectorAll("button")

    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",

        b.classList.contains("active") ? "true" : "false",
      ),
    );
}

// Education sorting dropdown.
$("education-sort").addEventListener("change", (e) => {
  renderEducation(e.target.value);

  paginate("education");
});

// Conference sorting dropdown.
$("conference-sort").addEventListener("change", (e) => {
  renderConferences(e.target.value);

  paginate("conferences");
});

// Award/certificate and course-semester filter buttons.
initFilter("recognition-filter", "type", renderRecognition);

initFilter("semester-filter", "semester", renderCourses);

// Responsive navigation menu toggle.
$("menu-button").addEventListener("click", () => {
  const open = $("nav-links").classList.toggle("open");

  $("menu-button").setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((a) =>
  a.addEventListener("click", () => {
    $("nav-links").classList.remove("open");

    $("menu-button").setAttribute("aria-expanded", "false");
  }),
);

/* ==========================================================
   FLOATING CV — INTERACTIVE REQUEST SYSTEM

   PURPOSE:
   Enhance the circular floating CV button.

   FEATURES:
   01. Preserve the existing mailto email request
   02. Show a professional confirmation notification
   03. Automatically dismiss the notification
   04. Allow closing the notification with Escape
   05. Support keyboard navigation
   06. Avoid duplicate event listeners

   IMPORTANT:
   Clicking the CV button does not confirm email delivery.
   ========================================================== */

function initializeFloatingCV() {
  // --------------------------------------------------------
  // 01. FIND FLOATING CV BUTTON
  // --------------------------------------------------------

  const cvButton = document.querySelector(".floating-cv");

  if (!cvButton) return;

  // Prevent duplicate initialization.
  if (cvButton.dataset.initialized === "true") return;

  cvButton.dataset.initialized = "true";

  // --------------------------------------------------------
  // 02. CREATE CONFIRMATION NOTIFICATION
  // --------------------------------------------------------

  const notification = document.createElement("div");

  notification.className = "floating-cv-notification";

  notification.setAttribute("role", "status");

  notification.setAttribute("aria-live", "polite");

  notification.hidden = true;

  notification.innerHTML = `
    <strong>Thank you for your interest!</strong>

    
<p>
  Your email application will open with a prepared CV request.
  Kindly review and send the email to complete your request.
  Thank you for your interest in my academic profile.
</p>

  `;

  document.body.appendChild(notification);

  // --------------------------------------------------------
  // 03. NOTIFICATION TIMER
  // --------------------------------------------------------

  let notificationTimer = null;

  // --------------------------------------------------------
  // 04. HIDE NOTIFICATION
  // --------------------------------------------------------

  function hideNotification() {
    notification.hidden = true;

    if (notificationTimer !== null) {
      clearTimeout(notificationTimer);
      notificationTimer = null;
    }
  }

  // --------------------------------------------------------
  // 05. DISPLAY NOTIFICATION
  // --------------------------------------------------------

  function showNotification() {
    if (notificationTimer !== null) {
      clearTimeout(notificationTimer);
    }

    notification.hidden = false;

    notificationTimer = setTimeout(() => {
      hideNotification();
    }, 5000);
  }

  // --------------------------------------------------------
  // 06. HANDLE CV BUTTON CLICK
  // --------------------------------------------------------

  cvButton.addEventListener("click", () => {
    // Show informational notification.
    showNotification();

    // Do not prevent the default action.
    // The existing mailto link opens normally.
  });

  // --------------------------------------------------------
  // 07. CLOSE NOTIFICATION WITH ESCAPE
  // --------------------------------------------------------

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideNotification();
    }
  });
}

// ==========================================================
// 08. INITIALIZE WHEN THE DOCUMENT IS READY
// ==========================================================

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeFloatingCV, {
    once: true,
  });
} else {
  initializeFloatingCV();
}

/* ==========================================================
   FLOATING ACADEMIC AI ASSISTANT

   PURPOSE:
   Control the Coming Soon information panel.

   FEATURES:
   01. Open panel when clicking the chatbot button
   02. Automatically close after 7 seconds
   03. Close using the X button
   04. Close using the Escape key
   05. Close when clicking outside
   06. Reset timer when reopened
   07. Preserve accessibility attributes
   08. Prevent duplicate initialization
   ========================================================== */

function initializeAcademicAI() {
  // --------------------------------------------------------
  // 01. GET CHATBOT ELEMENTS
  // --------------------------------------------------------

  const button = document.getElementById("floating-ai-button");

  const panel = document.getElementById("floating-ai-panel");

  const closeButton = document.getElementById("floating-ai-close");

  if (!button || !panel || !closeButton) return;

  // Avoid duplicate event listeners.
  if (button.dataset.initialized === "true") return;

  button.dataset.initialized = "true";

  // --------------------------------------------------------
  // 02. AUTO-CLOSE SETTINGS
  // --------------------------------------------------------

  const AUTO_CLOSE_DELAY = 7000; // 7 seconds

  let autoCloseTimer = null;

  // --------------------------------------------------------
  // 03. CLEAR EXISTING TIMER
  // --------------------------------------------------------

  function clearAutoCloseTimer() {
    if (autoCloseTimer !== null) {
      clearTimeout(autoCloseTimer);
      autoCloseTimer = null;
    }
  }

  // --------------------------------------------------------
  // 04. CLOSE CHATBOT PANEL
  // --------------------------------------------------------

  function closePanel() {
    clearAutoCloseTimer();

    panel.hidden = true;

    button.setAttribute("aria-expanded", "false");
  }

  // --------------------------------------------------------
  // 05. OPEN CHATBOT PANEL
  // --------------------------------------------------------

  function openPanel() {
    clearAutoCloseTimer();

    panel.hidden = false;

    button.setAttribute("aria-expanded", "true");

    // Automatically close after 7 seconds.
    autoCloseTimer = setTimeout(() => {
      closePanel();
    }, AUTO_CLOSE_DELAY);
  }

  // --------------------------------------------------------
  // 06. TOGGLE PANEL ON CHATBOT BUTTON CLICK
  // --------------------------------------------------------

  button.addEventListener("click", () => {
    if (panel.hidden) {
      openPanel();
    } else {
      closePanel();
    }
  });

  // --------------------------------------------------------
  // 07. CLOSE BUTTON
  // --------------------------------------------------------

  closeButton.addEventListener("click", () => {
    closePanel();

    button.focus();
  });

  // --------------------------------------------------------
  // 08. CLOSE USING ESCAPE
  // --------------------------------------------------------

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      closePanel();

      button.focus();
    }
  });

  // --------------------------------------------------------
  // 09. CLOSE WHEN CLICKING OUTSIDE
  // --------------------------------------------------------

  document.addEventListener("click", (event) => {
    if (panel.hidden) return;

    if (!panel.contains(event.target) && !button.contains(event.target)) {
      closePanel();
    }
  });
}

// ==========================================================
// 10. INITIALIZE CHATBOT
// ==========================================================

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeAcademicAI, {
    once: true,
  });
} else {
  initializeAcademicAI();
}

// ============================================================================
// 07. INITIAL RENDER
// Populate every section, then attach pagination, counters, and theme behavior.
// ============================================================================
$("year").textContent = new Date().getFullYear();

renderEducation();

renderExperience();

renderResearch();

renderPublications();

renderConferences();

renderRecognition();

renderCourses();

Object.keys(pageConfig).forEach((section) => paginate(section));

renderTotals();

setupTheme();
