// Single source for the About page and the terminal's `about` command.
import {
    SiAmazonwebservices,
    SiBootstrap,
    SiCodeigniter,
    SiDocker,
    SiFirebase,
    SiGin,
    SiGit,
    SiGo,
    SiInertia,
    SiLaravel,
    SiLivewire,
    SiMysql,
    SiNextdotjs,
    SiPhp,
    SiPostgresql,
    SiReact,
    SiSupabase,
    SiTailwindcss,
} from 'react-icons/si';

export interface Experience {
    company: string;
    position: string;
    period: string;
    description?: string;
}

export interface Education {
    school: string;
    degree: string;
    field?: string;
    period: string;
    description?: string;
}

export interface SkillCategory {
    label: string;
    // Brand color revealed on hover; omitted for monochrome logos (Next.js).
    // Uses a plain `.group:hover` selector instead of `group-hover:` because
    // Tailwind v4 wraps that in `@media (hover: hover)`, which touch
    // devices (and touch emulation) don't match.
    skills: { name: string; icon: React.ReactNode; color?: string }[];
}

export const experiences: Experience[] = [
    {
        company: 'Galesong Group',
        position: 'Software Engineer',
        period: 'Oct 2026 - Present',
        description:
            'Build and maintain web applications and internal tools across the group. Design APIs, improve system performance, and collaborate with cross-functional teams to ship new features.',
    },
    {
        company: 'PT. Digital Desa Indonesia',
        position: 'Backend Engineer Intern',
        period: '2025 - Mar 2026',
        description: 'Develop and troubleshoot internal business issues.',
    },
    {
        company: 'Freelancer',
        position: 'Software Engineer',
        period: '2024 - Present',
        description:
            'Worked on various projects, including web applications. Learnt new technologies and frameworks.',
    },
    {
        company: 'OKIF FT-UH',
        position: 'Chairman Of HMIF FT-UH',
        period: '2024 - 2025',
        description:
            'Planning and executing educational and social programs for students. Organizing and leading student activities.',
    },
];

export const education: Education[] = [
    {
        school: 'Hasanuddin University',
        degree: 'Bachelor of Informatics Engineering',
        period: '2022 - 2026',
        description:
            'Focused on software engineering, data structures, and web development. Learnt about algorithms, design patterns, and database management.',
    },
    {
        school: 'SMAN 3 Bone',
        degree: 'High School Diploma',
        field: 'Science',
        period: '2019 - 2022',
    },
];

export const currentlyLearning = [
    'Kubernetes',
    'Serverless',
    'Go',
    'gRPC',
    'Microservices',
    'Google Cloud Platform',
];

export const skillCategories: SkillCategory[] = [
    {
        label: 'Frontend',
        skills: [
            { name: 'React', icon: <SiReact />, color: '#61DAFB' },
            { name: 'Next.js', icon: <SiNextdotjs /> },
            { name: 'Inertia', icon: <SiInertia />, color: '#9553E9' },
            { name: 'Livewire', icon: <SiLivewire />, color: '#FB70A9' },
            { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
            { name: 'Bootstrap', icon: <SiBootstrap />, color: '#7952B3' },
        ],
    },
    {
        label: 'Backend',
        skills: [
            { name: 'PHP', icon: <SiPhp />, color: '#777BB4' },
            { name: 'Laravel', icon: <SiLaravel />, color: '#FF2D20' },
            { name: 'CodeIgniter', icon: <SiCodeigniter />, color: '#EF4223' },
            { name: 'Golang', icon: <SiGo />, color: '#00ADD8' },
            { name: 'Gin', icon: <SiGin />, color: '#008ECF' },
        ],
    },
    {
        label: 'Database & Cloud',
        skills: [
            { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
            { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
            { name: 'Supabase', icon: <SiSupabase />, color: '#3FCF8E' },
            { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
            { name: 'AWS', icon: <SiAmazonwebservices />, color: '#FF9900' },
        ],
    },
    {
        label: 'DevOps & Tools',
        skills: [
            { name: 'Git', icon: <SiGit />, color: '#F05032' },
            { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
        ],
    },
];
