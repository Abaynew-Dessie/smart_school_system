export const academicsData = {
  hero: {
    title: "Academics",
    subtitle: "A strong foundation for a brighter future.",
    breadcrumb: "Home > Academics",
  },
  approach: {
    title: "Our Academic Approach",
    description: "We offer a comprehensive and balanced curriculum designed to develop knowledge, skills, and values that prepare students for success in higher education and beyond.",
    cards: [
      { id: "app-1", title: "Strong Foundation", desc: "Building concepts for lifelong learning", more: "Core subjects are taught progressively so every student masters the fundamentals before moving to advanced topics, ensuring deep understanding at every stage.", icon: "BookOpen" },
      { id: "app-2", title: "Expert Faculty", desc: "Guidance from experienced educators", more: "Our teachers bring years of classroom experience and are trained in modern pedagogy, offering individual attention to every student.", icon: "UserCheck" },
      { id: "app-3", title: "Holistic Growth", desc: "Nurturing mind, body, and values", more: "We balance academics with sports, arts, and character education to help students grow into confident, well-rounded individuals.", icon: "Sparkles" },
      { id: "app-4", title: "Future Ready", desc: "Preparing students for tomorrow", more: "Digital literacy, critical thinking, and career guidance ensure our graduates are prepared for higher education and the modern workforce.", icon: "Trophy" }
    ]
  },
  programs: {
    title: "Academic Programs",
    subtitle: "We offer a wide range of programs to suit every learner's potential and future goals.",
    items: [
      { id: "p-1", title: "Primary School", grade: "Grades 1–5", more: "A joyful foundation stage focused on literacy, numeracy, creativity, and building curiosity through playful learning.", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=400" },
      { id: "p-2", title: "Middle School", grade: "Grades 6–8", more: "Students explore a wider curriculum, develop study habits, and grow independence through projects and team activities.", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400" },
      { id: "p-3", title: "High School", grade: "Grades 9–12", more: "Advanced coursework, electives, and exam preparation help students specialize and prepare for university admission.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400" },
      { id: "p-4", title: "Advanced Courses", grade: "For Excellence", more: "Enrichment and accelerated programs challenge top learners with STEM, research, and leadership opportunities.", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400" }
    ]
  },
  highlights: {
    title: "Curriculum Highlights",
    points: [
      "National Curriculum Aligned",
      "Experiential Learning",
      "STEM Focused Learning",
      "Technology Integrated",
      "Critical Thinking & Problem Solving",
      "Values & Life Skills"
    ]
  },
  facilities: {
    title: "Academic Facilities",
    items: [
      { id: "f-1", name: "Smart Classrooms", icon: "Monitor", slug: "smart-classrooms" },
      { id: "f-2", name: "Science Labs", icon: "FlaskConical", slug: "science-labs" },
      { id: "f-3", name: "Library", icon: "BookMarked", slug: "library" },
      { id: "f-4", name: "Computer Labs", icon: "Cpu", slug: "computer-labs" },
      { id: "f-5", name: "Sports & Arts", icon: "Activity", slug: "sports-arts" }
    ]
  },
  smartClassrooms: {
    hero: {
      title: "Smart Classrooms",
      subtitle: "Technology-enabled learning spaces designed for engagement, collaboration, and modern teaching.",
    },
    overview: {
      title: "Overview",
      description:
        "Our smart classrooms transform traditional lessons into interactive experiences. Each room is equipped with modern technology that supports dynamic teaching and helps students learn faster, retain more, and stay engaged.",
    },
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1200",
    features: [
      {
        title: "Interactive Whiteboards",
        description: "Touch-enabled displays that bring lessons to life with vivid visuals and real-time collaboration.",
      },
      {
        title: "Digital Tablets & Devices",
        description: "Students have access to tablets and computers for research, assignments, and digital learning.",
      },
      {
        title: "High-Speed Internet",
        description: "Reliable connectivity across every classroom supports online resources and cloud tools.",
      },
      {
        title: "Collaborative Seating",
        description: "Flexible seating arrangements encourage group work, discussion, and peer learning.",
      },
    ],
    highlights: [
      "Interactive smartboards in every room",
      "1:1 device access for students",
      "Adaptive learning software",
      "Real-time progress tracking for teachers",
    ],
    stats: [
      { number: "40+", label: "Smart Classrooms" },
      { number: "100%", label: "Classrooms Equipped" },
      { number: "15+", label: "Digital Learning Tools" },
    ],
    cta: {
      title: "Experience Our Smart Classrooms",
      description: "Visit our campus to see how technology enhances everyday learning.",
      buttonText: "Book a Campus Tour",
    },
  },
  scienceLabs: {
    hero: {
      title: "Science Labs",
      subtitle: "Fully equipped physics, chemistry, and biology laboratories where theory meets hands-on discovery.",
    },
    overview: {
      title: "Overview",
      description:
        "Our science laboratories provide students with a safe and inspiring environment to explore, experiment, and discover. Equipped with modern instruments and guided by expert faculty, students bring classroom theory to life through practical, inquiry-based learning.",
    },
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200",
    features: [
      {
        title: "Physics Lab",
        description: "Mechanics, optics, electricity, and electronics stations with precision measuring instruments.",
      },
      {
        title: "Chemistry Lab",
        description: "Well-ventilated stations with safety equipment, reagents, and glassware for experiments.",
      },
      {
        title: "Biology Lab",
        description: "Microscopes, specimens, and models for studying life sciences and anatomy up close.",
      },
      {
        title: "Safety First",
        description: "Full safety protocols, emergency showers, fire extinguishers, and trained lab assistants.",
      },
    ],
    highlights: [
      "Separate physics, chemistry, and biology labs",
      "Modern instruments and experiment kits",
      "Supervised practical sessions every week",
      "Science fairs and research projects encouraged",
    ],
    stats: [
      { number: "3", label: "Specialized Labs" },
      { number: "500+", label: "Experiment Kits" },
      { number: "98%", label: "Student Participation" },
    ],
    cta: {
      title: "Explore Science at Smart High",
      description: "Discover how our labs inspire curiosity and innovation in young scientists.",
      buttonText: "Book a Campus Tour",
    },
  },
  library: {
    hero: {
      title: "Library",
      subtitle: "A quiet haven of knowledge with thousands of books, digital resources, and dedicated study spaces.",
    },
    overview: {
      title: "Overview",
      description:
        "Our library is the academic heart of the school — a bright, welcoming space where students read, research, and study. With a rich collection of books, journals, and digital resources, it supports learning across every subject and encourages a lifelong love of reading.",
    },
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200",
    features: [
      {
        title: "Reading & Study Areas",
        description: "Comfortable seating zones for independent reading, quiet study, and group collaboration.",
      },
      {
        title: "Digital Resources",
        description: "E-books, online journals, and research databases accessible from school and home.",
      },
      {
        title: "Reference Collection",
        description: "Encyclopedias, dictionaries, and subject references for projects and assignments.",
      },
      {
        title: "Librarian Support",
        description: "Friendly librarians help students find resources and develop research skills.",
      },
    ],
    highlights: [
      "Over 20,000 print and digital titles",
      "Dedicated children's and teen sections",
      "Quiet study zones and group rooms",
      "Weekly reading programs and book clubs",
    ],
    stats: [
      { number: "20,000+", label: "Books & Resources" },
      { number: "12+", label: "Online Databases" },
      { number: "1,200", label: "Active Members" },
    ],
    workingHours: {
      title: "Library Working Hours",
      days: [
        { day: "Monday - Friday", hours: "7:30 AM - 4:00 PM" },
        { day: "Saturday", hours: "9:00 AM - 12:00 PM" },
        { day: "Sunday", hours: "Closed" },
      ],
    },
    cta: {
      title: "Visit Our Library",
      description: "Come explore our collection and discover the joy of reading at Smart High.",
      buttonText: "Book a Campus Tour",
    },
  },
  computerLabs: {
    hero: {
      title: "Computer Labs",
      subtitle: "Modern computer rooms equipped with the latest technology to build strong digital and coding skills.",
    },
    overview: {
      title: "Overview",
      description:
        "Our computer labs give every student access to modern hardware and software for learning, coding, and digital creativity. From foundational computer skills to programming and robotics, students develop the digital literacy essential for the modern world.",
    },
    image:
      "https://images.pexels.com/photos/3747481/pexels-photo-3747481.jpeg?auto=compress&cs=tinysrgb&w=1200",
    features: [
      {
        title: "Modern Workstations",
        description: "Latest desktops with high-speed processors, large monitors, and ergonomic seating.",
      },
      {
        title: "Coding & Robotics",
        description: "Programming lessons, robotics kits, and app development projects for all grades.",
      },
      {
        title: "Software & Tools",
        description: "Industry-standard software for design, office work, and multimedia creation.",
      },
      {
        title: "Safe Internet Use",
        description: "Supervised access with web filtering to keep students safe online.",
      },
    ],
    highlights: [
      "One dedicated computer per student",
      "Programming and robotics curriculum",
      "High-speed internet in every lab",
      "Digital citizenship and cyber safety lessons",
    ],
    stats: [
      { number: "4", label: "Computer Labs" },
      { number: "200+", label: "Workstations" },
      { number: "100%", label: "Students Skilled in Coding Basics" },
    ],
    cta: {
      title: "Explore Our Computer Labs",
      description: "See how we prepare students for a technology-driven future.",
      buttonText: "Book a Campus Tour",
    },
  },
  sportsArts: {
    hero: {
      title: "Sports & Arts",
      subtitle: "Indoor and outdoor facilities for sports, music, drama, and creative arts programs that build confidence and teamwork.",
    },
    overview: {
      title: "Overview",
      description:
        "At Smart High, we believe a well-rounded education goes beyond the classroom. Our sports and arts programs give students the chance to explore their talents, stay active, express themselves creatively, and build lasting friendships through teamwork and performance.",
    },
    image:
      "https://images.pexels.com/photos/8336927/pexels-photo-8336927.jpeg?auto=compress&cs=tinysrgb&w=1200",
    features: [
      {
        title: "Sports Facilities",
        description: "Basketball and tennis courts, a football field, and a fully equipped indoor gymnasium.",
      },
      {
        title: "Music & Band",
        description: "Music rooms with instruments, choir practice, and a school band that performs at events.",
      },
      {
        title: "Drama & Theater",
        description: "A stage and theater space for plays, debates, and cultural performances.",
      },
      {
        title: "Visual Arts",
        description: "Art studios for painting, sculpture, crafts, and digital design projects.",
      },
    ],
    highlights: [
      "Annual sports day and inter-school tournaments",
      "Music, dance, and drama clubs",
      "Art exhibitions and cultural festivals",
      "Coaching by experienced instructors",
    ],
    stats: [
      { number: "15+", label: "Sports & Arts Clubs" },
      { number: "2", label: "Sports Fields" },
      { number: "500+", label: "Students Participating" },
    ],
    cta: {
      title: "Discover Sports & Arts at Smart High",
      description: "See how our programs help students grow outside the classroom.",
      buttonText: "Book a Campus Tour",
    },
  },
  cta: {
    title: "Empowering Minds, Building Futures",
    description: "We are committed to academic excellence and the overall development of every student.",
    buttonText: "Explore Programs"
  }
};