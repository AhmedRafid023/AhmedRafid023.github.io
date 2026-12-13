// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-a-comprehensive-guide-to-backpropagation",
        
          title: "A Comprehensive Guide to Backpropagation",
        
        description: "A complete mathematical derivation and numerical example of Backpropagation in a two-layer Neural Network.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/backpropagation/";
          
        },
      },{id: "post-gradient-descent",
        
          title: "Gradient Descent",
        
        description: "Understanding the Gradient vector, Partial Derivatives, and Backpropagation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/gradient-descent/";
          
        },
      },{id: "post-convolutional-neural-network-cnn-detailed-mechanics-and-visualization",
        
          title: "Convolutional Neural Network (CNN): Detailed Mechanics and Visualization",
        
        description: "A detailed note on the structure, mechanics, and visualization of CNNs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/CNN/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-work-on-pentaml-at-blp-2025-task-1-linear-probing-of-pre-trained-transformer-based-models-for-bangla-hate-speech-detection-got-accepted-in-blp-workshop-at-aacl-ijcnlp-2025",
          title: 'Our work on “PentaML at BLP-2025 Task 1: Linear Probing of Pre-trained Transformer-based...',
          description: "",
          section: "News",},{id: "news-our-work-on-benchmarking-large-language-models-on-bangla-dialect-translation-and-dialectal-sentiment-analysis-got-accepted-in-blp-workshop-at-aacl-ijcnlp-2025",
          title: 'Our work on “Benchmarking Large Language Models on Bangla Dialect Translation and Dialectal...',
          description: "",
          section: "News",},{id: "news-our-work-on-how-good-llms-are-at-answering-bangla-medical-visual-questions-dataset-and-benchmarking-got-accepted-in-aaai-2026-aimedhealth",
          title: 'Our work on “How Good LLMs Are at Answering Bangla Medical Visual Questions?...',
          description: "",
          section: "News",},{id: "news-our-work-on-benchmarking-large-language-models-on-bangla-dialect-translation-and-dialectal-sentiment-analysis-got-the-best-paper-award-in-blp-workshop-at-aacl-ijcnlp-2025",
          title: 'Our work on “Benchmarking Large Language Models on Bangla Dialect Translation and Dialectal...',
          description: "",
          section: "News",},{id: "news-exciting-news-our-work-on-evaluating-large-vision-language-models-on-bangla-medical-visual-question-answering-has-been-accepted-at-the-2026-meeting-of-the-association-for-computational-linguistics-acl-san-diego-california",
          title: 'Exciting news! Our work on “Evaluating Large Vision Language Models on Bangla Medical...',
          description: "",
          section: "News",},{id: "news-exciting-news-our-work-on-bantmedqa-a-multimodal-benchmark-for-open-ended-bangla-medical-question-answering-has-been-accepted-at-the-2027-conference-of-the-european-chapter-of-the-association-for-computational-linguistics-eacl-main-conference",
          title: 'Exciting news! Our work on “BanTMedQA: A Multimodal Benchmark for Open-Ended Bangla Medical...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%68%6D%65%64%72%61%66%69%64%30%32%33@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/AhmedRafid023", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/rafid-ahmed-220007181", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=DQ9qaYsAAAAJ&hl", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
