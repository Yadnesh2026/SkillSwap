
export type Skill = {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  topics: string[];
  idealFor: string;
  starterProject: string;
  starterProjectDescription: string;
  level: string;
  duration: string;
  icon: string;
  color: string;
};

export const skills: Skill[] = [
  {
    id: 1,
    slug: "web-development",
    name: "Web Development",
    category: "Technology",
    description: "Learn HTML, CSS, JavaScript and build modern websites.",
    overview:
      "Learn how websites come together, from structuring a page to styling it and adding useful interactions. Build confidence by making small projects you can share.",
    topics: ["HTML structure and accessible content", "CSS layouts and responsive design", "JavaScript fundamentals and interactions"],
    idealFor:
      "Anyone curious about how websites are made, especially students who want to build a personal or class project.",
    starterProject: "Create a personal landing page",
    starterProjectDescription:
      "Build a one-page introduction with a responsive layout, a short bio, and links to a few projects or interests.",
    level: "Beginner",
    duration: "4 weeks",
    icon: "code",
    color: "blue",
  },
  {
    id: 2,
    slug: "graphic-design",
    name: "Graphic Design",
    category: "Design",
    description: "Master visual design, branding and creative layouts.",
    overview:
      "Explore the visual choices behind clear, memorable designs. Practice combining typography, color, and layout to communicate an idea.",
    topics: ["Color, contrast, and visual hierarchy", "Typography and layout basics", "Creating a simple poster or brand concept"],
    idealFor:
      "Students who enjoy visual problem-solving and want to make posters, presentations, or simple brand assets more effective.",
    starterProject: "Design a campus event poster",
    starterProjectDescription:
      "Choose a student event and create a poster that makes its date, location, and main message easy to understand at a glance.",
    level: "Intermediate",
    duration: "3 weeks",
    icon: "palette",
    color: "pink",
  },
  {
    id: 3,
    slug: "public-speaking",
    name: "Public Speaking",
    category: "Communication",
    description: "Build confidence and improve your presentation skills.",
    overview:
      "Practice shaping an idea into a talk and presenting it with clarity. Learn techniques to manage nerves, connect with an audience, and speak with confidence.",
    topics: ["Structuring a short talk", "Voice, pacing, and body language", "Practical presentation and feedback"],
    idealFor:
      "Anyone preparing for class presentations, interviews, student events, or simply hoping to feel more comfortable speaking up.",
    starterProject: "Give a two-minute talk",
    starterProjectDescription:
      "Pick a subject you enjoy, organize three key points, and deliver a short talk. Use a practice partner's feedback to improve it.",
    level: "Beginner",
    duration: "2 weeks",
    icon: "mic",
    color: "orange",
  },
  {
    id: 4,
    slug: "video-editing",
    name: "Video Editing",
    category: "Creative",
    description: "Create engaging videos using professional editing techniques.",
    overview:
      "Turn raw footage into a focused story. Learn how pacing, sound, and simple transitions can make a short video more engaging.",
    topics: ["Selecting and arranging footage", "Cuts, pacing, and transitions", "Audio cleanup and exporting a finished clip"],
    idealFor:
      "Students who want to create short videos for class projects, clubs, personal stories, or social media.",
    starterProject: "Edit a 30-second story",
    starterProjectDescription:
      "Combine a few short clips into a clear beginning, middle, and end, then add a title and balance the audio.",
    level: "Intermediate",
    duration: "3 weeks",
    icon: "video",
    color: "purple",
  },
  {
    id: 5,
    slug: "photography",
    name: "Photography",
    category: "Creative",
    description: "Understand composition, lighting and camera techniques.",
    overview:
      "Build an eye for strong images using the camera you already have. Experiment with composition and light, then review what makes a photograph work.",
    topics: ["Composition and framing", "Natural light and exposure", "Telling a story through a photo series"],
    idealFor:
      "Beginners who want to take more intentional photos with a phone or camera and learn by experimenting.",
    starterProject: "Make a five-photo story",
    starterProjectDescription:
      "Choose a familiar place or theme, take five photos that show different details, and arrange them to tell a small story.",
    level: "Beginner",
    duration: "2 weeks",
    icon: "camera",
    color: "green",
  },
  {
    id: 6,
    slug: "data-science",
    name: "Data Science",
    category: "Technology",
    description: "Explore Python, data analysis and machine learning.",
    overview:
      "Use data to answer practical questions. Get familiar with organizing information, spotting patterns, and explaining what the results mean.",
    topics: ["Python basics for working with data", "Cleaning and exploring datasets", "Visualizing findings and communicating insights"],
    idealFor:
      "Students who like asking questions, finding patterns, and using evidence to explain how something works.",
    starterProject: "Explore a small public dataset",
    starterProjectDescription:
      "Choose a dataset about a topic you care about, find one interesting pattern, and present it in a simple chart with a short explanation.",
    level: "Intermediate",
    duration: "5 weeks",
    icon: "chart",
    color: "cyan",
  },
  {
    id: 7,
    slug: "ui-ux-design",
    name: "UI/UX Design",
    category: "Design",
    description: "Design intuitive digital experiences and interfaces.",
    overview:
      "Think through a digital experience from a user's perspective. Learn to sketch flows, create simple prototypes, and improve them with feedback.",
    topics: ["User needs and task flows", "Wireframes and interface patterns", "Prototyping and usability feedback"],
    idealFor:
      "Creative problem-solvers who are interested in making apps and websites clearer and easier for people to use.",
    starterProject: "Improve one student task",
    starterProjectDescription:
      "Sketch a simpler way for students to complete a familiar task, such as finding a study group or checking an event schedule.",
    level: "Beginner",
    duration: "4 weeks",
    icon: "figma",
    color: "pink",
  },
  {
    id: 8,
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Business",
    description: "Learn SEO, social media and online marketing strategies.",
    overview:
      "Understand how online content reaches the right audience. Explore practical ways to plan campaigns, improve discoverability, and measure engagement.",
    topics: ["Audience and content planning", "Search visibility and social channels", "Campaign goals and basic performance metrics"],
    idealFor:
      "Students who enjoy communication and want to help a club, project, or small organization reach more people online.",
    starterProject: "Plan a student-club campaign",
    starterProjectDescription:
      "Create a one-week content plan for a campus event, including who it is for, what to share, and how to measure interest.",
    level: "Beginner",
    duration: "3 weeks",
    icon: "megaphone",
    color: "orange",
  },
];
