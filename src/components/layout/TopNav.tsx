import React from 'react';

export function TopNav() {
  return (
    <header className="h-16 flex items-center justify-between border-b px-6 bg-background">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold tracking-tight">OpenRouter Evaluator</h1>
      </div>
      <div className="flex items-center gap-4">
        {/* We'll add user profile and auth state here later */}
        <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md shadow-sm hover:bg-primary/90 transition-colors">
          Login with OpenRouter
        </button>
      </div>
    </header>
  );
}
