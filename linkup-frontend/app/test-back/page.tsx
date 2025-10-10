"use client";

import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function TestBackPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Test Back Button</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">BackButton Component</h2>
            <BackButton />
            <p className="text-sm text-gray-600 mt-2">Click the arrow button above</p>
          </div>
          
          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Test with window.history.back()</h2>
            <button 
              onClick={() => {
                console.log('Direct button clicked!');
                console.log('History length:', window.history.length);
                window.history.back();
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Direct Back
            </button>
            <p className="text-sm text-gray-600 mt-2">Click this button to test window.history.back()</p>
          </div>
          
          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Navigation Links</h2>
            <div className="space-x-4">
              <Link href="/dashboard" className="text-blue-500 hover:underline">
                Go to Dashboard
              </Link>
              <Link href="/create-post" className="text-blue-500 hover:underline">
                Go to Create Post
              </Link>
            </div>
            <p className="text-sm text-gray-600 mt-2">Use these links to navigate, then test the back button</p>
          </div>
        </div>
      </div>
    </div>
  );
}
