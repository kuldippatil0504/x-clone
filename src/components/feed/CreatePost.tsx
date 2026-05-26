"use client";

import { useState, useRef } from "react";
import { Image as ImageIcon, Smile, MapPin, Calendar, ListTodo, X } from "lucide-react";
import { useNexusStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import Image from "next/image";

const POST_IMAGE_PRESETS = [
  { name: "Tech Setup", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&fit=crop&q=80" },
  { name: "CPython Code", url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&fit=crop&q=80" },
  { name: "Modern Desk", url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&fit=crop&q=80" },
  { name: "Space nebula", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&fit=crop&q=80" },
];

export default function CreatePost() {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(false);

  const store = useNexusStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePost = () => {
    if (!content.trim() && !selectedImage) return;
    if (content.length > 280) return;
    
    store.addPost(content, selectedImage || undefined);
    setContent("");
    setSelectedImage(null);
    setShowPresets(false);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const progress = (content.length / 280) * 100;

  return (
    <div className="flex gap-4 p-4 border-b">
      <div className="h-10 w-10 relative flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
        <Image 
          src={store.currentUser.avatar} 
          fill
          className="rounded-full object-cover" 
          alt="Profile" 
        />
      </div>
      
      <div className="flex-1 flex flex-col gap-2">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleTextareaChange}
          onFocus={() => setIsFocused(true)}
          placeholder="What is happening?!"
          className="w-full bg-transparent text-xl outline-none resize-none min-h-[50px] pt-2 text-[var(--foreground)]"
          maxLength={280}
        />

        {/* Selected Image Preview */}
        {selectedImage && (
          <div className="relative mt-2 rounded-2xl overflow-hidden border max-h-[300px] w-full">
            <Image 
              src={selectedImage} 
              alt="Preview" 
              width={600} 
              height={300} 
              className="w-full object-cover max-h-[300px]" 
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-black/90 text-white rounded-full transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Image Presets Panel */}
        {showPresets && (
          <div className="mt-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-secondary uppercase tracking-wider">Select a premium image</span>
              <button 
                onClick={() => setShowPresets(false)}
                className="p-1 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {POST_IMAGE_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImage(preset.url);
                    setShowPresets(false);
                  }}
                  className="relative h-16 rounded-lg overflow-hidden border hover:border-primary transition-all group"
                >
                  <Image src={preset.url} fill className="object-cover group-hover:scale-105 transition-transform" alt={preset.name} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {(isFocused || content.length > 0 || selectedImage) && (
          <div className="flex items-center justify-between pt-2 border-t mt-2">
            <div className="flex gap-1">
              {[ImageIcon, ListTodo, Smile, Calendar, MapPin].map((Icon, i) => {
                const isImage = i === 0;
                return (
                  <button 
                    key={i} 
                    onClick={() => {
                      if (isImage) {
                        setShowPresets(!showPresets);
                      }
                    }}
                    className={cn(
                      "p-2 rounded-full hover:bg-primary/10 text-primary transition-colors",
                      i > 2 && "hidden sm:block"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              {content.length > 0 && (
                <div className="relative h-6 w-6">
                  <svg className="h-full w-full" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-neutral-200 dark:stroke-neutral-800"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className={cn(
                        "transition-all duration-300",
                        content.length > 260 ? "stroke-yellow-500" : "stroke-primary"
                      )}
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset={100 - progress}
                    />
                  </svg>
                  {content.length > 260 && (
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-medium">
                      {280 - content.length}
                    </span>
                  )}
                </div>
              )}
              
              <button
                onClick={handlePost}
                disabled={!content.trim() && !selectedImage}
                className="primary-button py-1.5 px-6 disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
