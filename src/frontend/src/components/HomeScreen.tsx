import { Sparkles, MessageSquare, Users, Zap } from 'lucide-react';

export default function HomeScreen() {
  const currentYear = new Date().getFullYear();
  
  const questions = [
    {
      icon: Sparkles,
      question: "What is the main purpose of your app?",
      description: "Describe what problem it solves or what value it provides"
    },
    {
      icon: Zap,
      question: "What are the key features you need?",
      description: "List the core functionality users will interact with"
    },
    {
      icon: Users,
      question: "Who are your target users?",
      description: "Define your audience and their needs"
    },
    {
      icon: MessageSquare,
      question: "What makes your app unique?",
      description: "Share any special requirements or differentiators"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-10 bg-background/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg text-foreground">Your App</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-4xl animate-fade-in">
          {/* Hero Section */}
          <div className="text-center mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Project Created Successfully
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance">
              Let's Build Something
              <span className="block text-primary mt-2">Amazing Together</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Your project is ready to go. To get started, tell me about the app you want to create.
            </p>
          </div>

          {/* Questions Grid */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-12">
            {questions.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-card border border-border rounded-xl p-6 hover:shadow-soft transition-all duration-300 hover:border-primary/30"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1 text-balance">
                        {item.question}
                      </h3>
                      <p className="text-sm text-muted-foreground text-balance">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-8 sm:p-10 border border-border/50 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Ready to Start?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto text-balance">
              Share your vision in the chat, and I'll help you build a beautiful, functional application tailored to your needs.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium shadow-sm hover:shadow-glow transition-all">
              <MessageSquare className="w-5 h-5" />
              <span>Describe Your App in Chat</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Your App. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with{' '}
              <span className="text-primary inline-block animate-pulse">♥</span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'unknown-app'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
