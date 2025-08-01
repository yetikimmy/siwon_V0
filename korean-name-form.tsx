"use client"

import { Input } from "@/components/ui/input"

export default function Component() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
      {/* Progress Bar */}
      <div className="w-full max-w-md mb-16">
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full w-1/4 bg-black rounded-full"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-md flex-1 flex flex-col">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-black leading-tight">
            이름을
            <br />
            입력해주세요
          </h1>
        </div>

        {/* Input Field */}
        <div className="mb-8">
          <Input
            type="text"
            placeholder="이름"
            className="h-14 text-lg border-gray-300 rounded-xl px-4 placeholder:text-gray-400 focus:border-gray-400 focus:ring-0"
          />
        </div>
      </div>
    </div>
  )
}
