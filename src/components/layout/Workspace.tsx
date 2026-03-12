import React from 'react';

export function Workspace() {
  return (
    <main className="flex-1 h-[calc(100vh-4rem)] overflow-hidden flex flex-col bg-background">
      {/* Model Selection and Controls Area */}
      <div className="h-16 border-b flex items-center px-4 gap-4 shrink-0">
        <div className="text-sm font-medium">Model 1</div>
        <div className="text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground">
          + Add Model (up to 5)
        </div>
      </div>

      {/* Response Grid Area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-full">
            {/* Example Response Card placeholder */}
            <div className="border rounded-xl shadow-sm bg-card text-card-foreground flex flex-col">
              <div className="p-4 border-b font-medium text-sm flex justify-between items-center bg-muted/40">
                <span>Model Name Placeholder</span>
              </div>
              <div className="p-4 flex-1 overflow-y-auto text-sm">
                Awaiting prompt...
              </div>
            </div>
        </div>
      </div>

      {/* Prompt Input Area */}
      <div className="p-4 border-t bg-background shrink-0">
        <div className="max-w-4xl mx-auto flex gap-2">
          <textarea 
            className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
            placeholder="Type your prompt here..."
            rows={1}
          />
          <button className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90">
            Run
          </button>
        </div>
      </div>
    </main>
  );
}
