import React, { useState, useCallback } from 'react';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import { Textarea } from '@/renderer/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/renderer/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/renderer/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/renderer/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/renderer/components/ui/tooltip';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from '@/renderer/components/ui/toast';
import { useToast } from '@/renderer/hooks/use-toast';
import Section from '@/renderer/components/Section';
import { Sparkles, LayoutGrid, FileText, Palette, ChevronRight, AlertCircle, List, MessageSquare, Info, Bell } from 'lucide-react';

function RedesignedComponentsDemo() {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const { toast } = useToast();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }, []);

  const handleTextareaChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextareaValue(e.target.value);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/90 to-blue-600 py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_40%)]"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-white/10 rotate-45"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border-2 border-white/10 rounded-full"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-6xl font-bold mb-6 tracking-tight text-white">
              Redesigned Components
            </h1>
            <p className="text-2xl text-white/90 mb-12 leading-relaxed max-w-2xl mx-auto">
              Explore our beautifully redesigned UI components with modern aesthetics and enhanced interactions
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button
                className="bg-white text-blue-700 hover:bg-white/90 text-lg py-6 px-10 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => document.getElementById('components-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Components
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 text-lg py-6 px-10 rounded-xl font-medium transition-all duration-300"
              >
                View Design Guidelines
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Components Section */}
      <div className="container mx-auto px-4 py-24 max-w-6xl" id="components-section">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
            <LayoutGrid className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-4xl font-bold mb-6">Component Showcase</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Each component has been meticulously redesigned with modern aesthetics and enhanced user interactions
          </p>
        </div>

        {/* Buttons Section */}
        <Section
          title="Buttons"
          description="Redesigned with gradient effects, smooth animations, and enhanced interactions"
          icon={<FileText className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Button Variants</h3>
              <div className="flex flex-wrap gap-6">
                <Button variant="default" size="lg">
                  Primary Button
                </Button>
                <Button variant="outline" size="lg">
                  Outline Button
                </Button>
                <Button variant="secondary" size="lg">
                  Secondary Button
                </Button>
                <Button variant="ghost" size="lg">
                  Ghost Button
                </Button>
                <Button variant="destructive" size="lg">
                  Destructive Button
                </Button>
                <Button variant="link" size="lg">
                  Link Button
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Button Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
          </div>
        </Section>

        {/* Form Elements Section */}
        <Section
          title="Form Elements"
          description="Redesigned with enhanced focus states, smooth animations, and modern aesthetics"
          icon={<FileText className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="demo-input" className="text-lg font-semibold">
                Input Field
              </Label>
              <Input
                id="demo-input"
                placeholder="Enter your name..."
                value={inputValue}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Label htmlFor="required-input" className="text-lg font-semibold">
                  Required Input Field
                </Label>
                <span className="text-red-500 font-bold">*</span>
              </div>
              <Input
                id="required-input"
                placeholder="This field is required..."
                className="border-red-300 focus-visible:border-red-500 dark:border-red-700 dark:focus-visible:border-red-500"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="demo-textarea" className="text-lg font-semibold">
                Textarea Field
              </Label>
              <Textarea
                id="demo-textarea"
                placeholder="Enter your message..."
                value={textareaValue}
                onChange={handleTextareaChange}
                rows={4}
              />
            </div>
          </div>
        </Section>

        {/* Cards Section */}
        <Section
          title="Cards"
          description="Redesigned with enhanced shadows, hover effects, and modern layouts"
          icon={<Palette className="h-6 w-6 text-blue-500" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="group">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  This card demonstrates the default styling with hover effects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300">
                  Hover over this card to see the enhanced shadow and subtle lift effect. The card features smooth transitions and modern aesthetics.
                </p>
              </CardContent>
              <CardFooter className="justify-between">
                <Button variant="outline">Learn More</Button>
                <Button>
                  Get Started
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
            
            <Card className="group">
              <CardHeader>
                <CardTitle>Feature Card</CardTitle>
                <CardDescription>
                  This card showcases the redesigned layout and typography
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300 mb-6">
                  The card design features increased padding, enhanced typography, and smooth border transitions for a more luxurious feel.
                </p>
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg">
                  <p className="text-sm font-medium text-primary">
                    Enhanced with subtle gradients and smooth animations
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  Explore Features
                </Button>
              </CardFooter>
            </Card>
          </div>
        </Section>

        {/* Dialog Section */}
        <Section
          title="Dialog"
          description="Redesigned with modern aesthetics and enhanced user interactions"
          icon={<MessageSquare className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Dialog</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    Open Dialog
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                    <DialogDescription>
                      This is a redesigned dialog component with enhanced styling and animations.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-slate-700 dark:text-slate-300">
                      The dialog features smooth entry and exit animations, enhanced typography, and modern layout. It provides a clean and focused user experience.
                    </p>
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Confirm</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Dialog with Form</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary">
                    Open Form Dialog
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>User Registration</DialogTitle>
                    <DialogDescription>
                      Fill out the form below to create your account.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" placeholder="Enter your password" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Register</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </Section>

        {/* Select Section */}
        <Section
          title="Select"
          description="Redesigned with enhanced styling and improved user interactions"
          icon={<List className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Select</h3>
              <Select defaultValue="option-1">
                <SelectTrigger className="w-full md:w-[300px]">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option-1">Option 1</SelectItem>
                  <SelectItem value="option-2">Option 2</SelectItem>
                  <SelectItem value="option-3">Option 3</SelectItem>
                  <SelectItem value="option-4">Option 4</SelectItem>
                  <SelectItem value="option-5">Option 5</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Select with Groups</h3>
              <Select defaultValue="group-1-option-1">
                <SelectTrigger className="w-full md:w-[300px]">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <div className="px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Group 1
                  </div>
                  <SelectItem value="group-1-option-1">Group 1 - Option 1</SelectItem>
                  <SelectItem value="group-1-option-2">Group 1 - Option 2</SelectItem>
                  <div className="px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Group 2
                  </div>
                  <SelectItem value="group-2-option-1">Group 2 - Option 1</SelectItem>
                  <SelectItem value="group-2-option-2">Group 2 - Option 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Section>

        {/* Toast Section */}
        <Section
          title="Toast"
          description="Redesigned with modern aesthetics and smooth animations"
          icon={<Bell className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Toast Variants</h3>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    toast({
                      title: "Success",
                      description: "Your action was successful!",
                      variant: "success",
                    });
                  }}
                >
                  Success Toast
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    toast({
                      title: "Info",
                      description: "This is an informational message.",
                      variant: "default",
                    });
                  }}
                >
                  Info Toast
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Warning",
                      description: "This is a warning message.",
                      variant: "warning",
                    });
                  }}
                >
                  Warning Toast
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    toast({
                      title: "Error",
                      description: "An error occurred while processing your request.",
                      variant: "error",
                    });
                  }}
                >
                  Error Toast
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* Tooltip Section */}
        <Section
          title="Tooltip"
          description="Redesigned with enhanced styling and smooth animations"
          icon={<Info className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Tooltip Variants</h3>
              <div className="flex flex-wrap gap-8">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        Top Tooltip
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p>Tooltip content on top</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        Bottom Tooltip
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Tooltip content on bottom</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        Left Tooltip
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                      <p>Tooltip content on left</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        Right Tooltip
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      <p>Tooltip content on right</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        </Section>

        {/* Interactive Demo Section */}
        <Section
          title="Interactive Demo"
          description="Test the redesigned components with real interactions"
          icon={<Sparkles className="h-6 w-6 text-blue-500" />}
        >
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="interactive-input" className="text-lg font-semibold">
                  Interactive Input
                </Label>
                <Input
                  id="interactive-input"
                  placeholder="Type something here..."
                  value={inputValue}
                  onChange={handleInputChange}
                />
                {inputValue && (
                  <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      You typed: <span className="font-medium text-blue-500">{inputValue}</span>
                    </p>
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                <Label htmlFor="interactive-textarea" className="text-lg font-semibold">
                  Interactive Textarea
                </Label>
                <Textarea
                  id="interactive-textarea"
                  placeholder="Type a message here..."
                  value={textareaValue}
                  onChange={handleTextareaChange}
                  rows={4}
                />
                {textareaValue && (
                  <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Textarea content: <span className="font-medium text-blue-500">{textareaValue}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <Button size="lg" className="w-full">
                Submit Demo Form
              </Button>
            </div>
          </div>
        </Section>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 to-slate-950 text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-500" />
                SmartSlide Studio
              </h3>
              <p className="text-slate-400 mb-6">
                Redesigned components with modern aesthetics and enhanced user experiences
              </p>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                View Documentation
              </Button>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Components</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Buttons</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Inputs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Textarea</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cards</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Design Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Development Docs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Component Library</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub Repository</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
            <p>© 2026 SmartSlide Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default RedesignedComponentsDemo;