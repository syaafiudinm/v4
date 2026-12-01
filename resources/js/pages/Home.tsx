import BlogCard from '@/components/BlogCard';
import Layout from '@/components/Layouts';
import Section, { Divider, Highlight, accentLink } from '@/components/Section';
import SeoHead from '@/components/SeoHead';
import Terminal from '@/components/Terminal';
import { Post, Project } from '@/types/models';
import { Link } from '@inertiajs/react';

interface Props {
    recentPosts?: Post[];
    featuredProjects?: Project[];
}

function EmptyState({ children }: { children: React.ReactNode }) {
    return (
        <p className="text-base text-gray-500 dark:text-gray-400">{children}</p>
    );
}

export default function Home({ recentPosts, featuredProjects }: Props) {
    return (
        <Layout>
            <SeoHead
                title="Home"
                description="Andi Syafiudin Musafir - Software Engineer creating beautiful and functional applications. Specializing in Laravel, React, and modern web technologies."
                keywords="andi syafiudin musafir, web developer, software engineer, laravel, react, portfolio"
                url="/"
                type="website"
            />

            {/* ── Intro ── */}
            <section className="flex flex-col gap-2">
                <p className="text-lg leading-[27px] text-gray-700 dark:text-gray-300">
                    <Highlight>Software engineer</Highlight> based in Indonesia,
                    building beautiful and functional applications with{' '}
                    <Highlight>Laravel</Highlight>, <Highlight>React</Highlight>
                    , and <Highlight>Go</Highlight>. Informatics Engineering
                    graduate of Hasanuddin University.
                </p>
                <Link
                    href="/contact"
                    className={`text-lg leading-[27px] ${accentLink}`}
                >
                    Interested in working together? Get in touch!
                </Link>
                <div className="mt-4">
                    <Terminal
                        autoRun="projects"
                        projects={featuredProjects}
                        posts={recentPosts}
                    />
                </div>
            </section>

            <Divider />

            {/* ── Recent Posts ── */}
            <Section
                title="Recent writing"
                action={{ href: '/posts', label: 'View all' }}
            >
                {recentPosts && recentPosts.length > 0 ? (
                    <div className="-my-4 divide-y divide-gray-200 dark:divide-gray-800">
                        {recentPosts.slice(0, 3).map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <EmptyState>No posts yet.</EmptyState>
                )}
            </Section>
        </Layout>
    );
}
