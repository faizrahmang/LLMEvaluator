import React from 'react';

export function AppSidebar() {
  return (
    <aside className="w-80 h-[calc(100vh-4rem)] border-r flex flex-col bg-muted/20">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-lg">AI Assistant</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Chat here to get recommended models or prompt ideas.
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Chat messages will go here */}
        <div className="bg-background border rounded-lg p-3 text-sm">
          👋 Hi! I can help you pick the right models for your task. 
          What kind of evaluation do you want to run?
        </div>
      </div>
      <div className="p-4 border-t">
        <input 
          type="text" 
          placeholder="Ask me anything..." 
          className="w-full flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
    </aside>
  );
}
