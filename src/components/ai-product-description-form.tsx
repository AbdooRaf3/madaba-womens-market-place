"use client"

import { useState } from "react"
import { Wand2 } from "lucide-react"

import { generateDescriptionAction } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface AIProductDescriptionFormProps {
  onDescriptionChange: (description: string) => void;
}

export function AIProductDescriptionForm({ onDescriptionChange }: AIProductDescriptionFormProps) {
  const [title, setTitle] = useState("")
  const [attributes, setAttributes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleGenerate = async () => {
    if (!title || !attributes) {
      toast({
        title: "Missing Information",
        description: "Please provide a product title and some attributes.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    const result = await generateDescriptionAction({ productTitle: title, productAttributes: attributes })
    setIsLoading(false)

    if (result.error) {
      toast({
        title: "Generation Failed",
        description: result.error,
        variant: "destructive",
      })
    } else if (result.description) {
      onDescriptionChange(result.description)
      toast({
        title: "Description Generated!",
        description: "The AI-generated description has been added below.",
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Description Generator</CardTitle>
        <CardDescription>
          Let AI help you write a compelling product description. Provide a title and key attributes.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="ai-title">Product Title</Label>
          <Input 
            id="ai-title" 
            placeholder="e.g., Handcrafted Leather Handbag" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="ai-attributes">Product Attributes (comma-separated)</Label>
          <Input 
            id="ai-attributes" 
            placeholder="e.g., genuine leather, spacious, brown, for daily use"
            value={attributes}
            onChange={(e) => setAttributes(e.target.value)}
          />
        </div>
        <Button onClick={handleGenerate} disabled={isLoading}>
          <Wand2 className="mr-2 h-4 w-4" />
          {isLoading ? "Generating..." : "Generate with AI"}
        </Button>
      </CardContent>
    </Card>
  )
}
