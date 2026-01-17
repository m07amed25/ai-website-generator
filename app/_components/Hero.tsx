"use client";

import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import axios from "axios";
import {
  ArrowUp,
  ImagePlus,
  Key,
  LayoutDashboard,
  HomeIcon,
  User,
  Loader2Icon,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { set } from "date-fns";

const suggestion = [
  {
    label: "Dashboard",
    prompt:
      "Create an analytics dashboard to track customers and revenues data fora SaaS",
    icon: LayoutDashboard,
  },
  {
    label: "SignUp Form",
    prompt:
      "Create a modern sign up form with email/password fields, Google and Github login options and terms checkbox",
    icon: Key,
  },
  {
    label: "Hero",
    prompt:
      "Create a modern header and centered hero section for a productivity SaaS. Include a badge for feature announcement, a title with a suptle gradient effect, subtitle, CTA, small social proof and an image.",
    icon: HomeIcon,
  },
  {
    label: "User Profile Card",
    prompt:
      "Create a modern user profile card component for a social media website.",
    icon: User,
  },
];

function Hero() {
  const [userInput, setUserInput] = useState<string>("");
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  const CreateNewProject = async () => {
    setLoading(true);
    const projectId = uuidv4();
    const frameId = generateRandomFrameNumber();
    const messages = [
      {
        role: "user",
        content: userInput,
      },
    ];

    try {
      const result = await axios.post("/api/projects", {
        projectId: projectId,
        frameId: frameId,
        messages: messages,
      });

      console.log("Project created successfully:", result.data);
      toast.success("Project created successfully");

      // Navigate to playground
      router.push(`/playground/${projectId}?frameId=${frameId}`);

      setLoading(false);
    } catch (error) {
      toast.error("Error creating project");
      console.log("Error creating project:", error);
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col items-center h-[80vh] justify-center">
      {/* Header & Description */}
      <h2 className="font-bold text-6xl">What should we design?</h2>
      <p className="mt-2 text-xl text-gray-500">
        Generate, edit and explore designs with AI. Export to code.
      </p>

      {/* Input */}
      <div className="w-full max-w-2xl p-5 border mt-5 rounded-2xl">
        <textarea
          value={userInput}
          onChange={(event) => setUserInput(event.target.value)}
          placeholder="Describe your page design..."
          className="w-full h-24 focus:outline-none focus:ring-0 resize-none"
        />
        <div className="flex justify-between items-center">
          <Button variant="ghost" size="icon">
            <ImagePlus />
          </Button>
          {!user ? (
            <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
              <Button disabled={!userInput || loading}>
                <ArrowUp />
              </Button>
            </SignInButton>
          ) : (
            <Button disabled={!userInput || loading} onClick={CreateNewProject}>
              {loading ? <Loader2Icon className="animate-spin" /> : <ArrowUp />}
            </Button>
          )}
        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-4 flex gap-3">
        {suggestion.map((suggestion, index) => (
          <Button
            key={index}
            variant={"outline"}
            onClick={() => setUserInput(suggestion.prompt)}
          >
            <suggestion.icon />
            {suggestion.label}
          </Button>
        ))}
      </div>
    </section>
  );
}

export default Hero;

const generateRandomFrameNumber = () => {
  const num = Math.floor(100000 * Math.random());

  return num;
};
