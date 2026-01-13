import HookCard from '@/components/HookCard';
import { Hook } from '@/types/hook';
import hooksData from '@/data/hooks.json';

export default function Home() {
  const hooks: Hook[] = hooksData.hooks as Hook[];
  const featuredHooks = hooks.filter(hook => hook.featured);
  const regularHooks = hooks.filter(hook => !hook.featured);

  return (
    <div className="min-h-screen bg-[#faf9f5] dark:bg-[#141413]">
      <header className="bg-white/60 dark:bg-[#141413]/60 backdrop-blur-sm border-b border-[#e8e6dc]/30 dark:border-[#b0aea5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="/hookhub-logo.svg" alt="HookHub Logo" className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold text-[#141413] dark:text-[#faf9f5]">
                  HookHub
                </h1>
                <p className="text-[#b0aea5] dark:text-[#e8e6dc] mt-1">
                  Discover Claude Code Hooks
                </p>
              </div>
            </div>
            <div className="flex-1 max-w-lg">
              <input
                type="search"
                placeholder="Search hooks..."
                className="w-full px-4 py-2 border border-[#e8e6dc]/50 dark:border-[#b0aea5]/50 rounded-lg bg-white dark:bg-[#141413] text-[#141413] dark:text-[#faf9f5] placeholder-[#b0aea5]/60 dark:placeholder-[#e8e6dc]/60 focus:ring-2 focus:ring-[#d97757] focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-20 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-[#141413] dark:text-[#faf9f5] mb-6 tracking-tight leading-tight">
              Claude Code Hooks
            </h2>
            <p className="text-xl md:text-2xl text-[#b0aea5] dark:text-[#e8e6dc] mb-10 leading-relaxed">
              Enhance your workflows with community-driven hooks
            </p>
            <button className="px-10 py-4 bg-[#d97757] hover:bg-[#c86647] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-[#d97757]/20 hover:shadow-xl hover:shadow-[#d97757]/30 hover:-translate-y-0.5">
              Explore Hooks
            </button>
          </div>
        </section>

        {featuredHooks.length > 0 && (
          <section className="mb-16">
            <h3 className="text-2xl font-semibold text-[#141413] dark:text-[#faf9f5] mb-8">
              Featured Hooks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredHooks.map((hook) => (
                <HookCard key={hook.id} hook={hook} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h3 className="text-2xl font-semibold text-[#141413] dark:text-[#faf9f5] mb-8">
            All Hooks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {regularHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
