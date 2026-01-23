import React, { useState } from 'react';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import { Textarea } from '@/renderer/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/renderer/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/renderer/components/ui/select';
import { useToast } from '@/renderer/hooks/use-toast';
import CodeEditor, { CodeLanguage } from '@/renderer/components/CodeEditor';
import RichTextEditor from '@/renderer/components/RichTextEditor';
import ComponentLibrarySidebar from '@/renderer/components/ComponentLibrarySidebar';
import { Code, Type, FileText, List, Palette, CheckCircle2, Sparkles, LayoutGrid, Layers } from 'lucide-react';

function DemoPage() {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [selectValue, setSelectValue] = useState('cpp');
  const [codeValue, setCodeValue] = useState('// 开始编写代码\nconsole.log("Hello, World!");');
  const [richTextValue, setRichTextValue] = useState('<h1>Hello World</h1><p>This is a demo page for SmartSlide Studio.</p>');
  const [selectedLanguage, setSelectedLanguage] = useState<CodeLanguage>('cpp');
  const { toast } = useToast();

  const handleShowToast = () => {
    toast({
      title: '操作成功',
      description: '这是一个Toast提示消息',
      icon: CheckCircle2,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_40%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
              SmartSlide Studio
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              组件演示中心
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                className="bg-white text-blue-700 hover:bg-white/90 text-lg py-6 px-8 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => document.getElementById('demo-content')?.scrollIntoView({ behavior: 'smooth' })}
              >
                开始探索
              </Button>
              <Button
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 text-lg py-6 px-8 rounded-xl font-medium transition-all duration-300"
              >
                查看文档
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 max-w-7xl" id="demo-content">
        {/* Feature Grid */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-slate-50">核心功能</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              探索SmartSlide Studio的强大组件库和编辑功能
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <FileText className="h-16 w-16 text-white" />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">表单组件</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  现代化的表单控件，支持各种输入场景
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  包含输入框、文本域、选择器等多种表单元素，支持实时验证和反馈。
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  查看详情
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Code className="h-16 w-16 text-white" />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">代码编辑器</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  基于CodeMirror的专业代码编辑体验
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  支持多种编程语言，提供语法高亮、自动缩进等专业功能。
                </p>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                  查看详情
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Type className="h-16 w-16 text-white" />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">富文本编辑器</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  所见即所得的内容创作工具
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  支持HTML编辑和富文本模式，满足各种内容创作需求。
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  查看详情
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-0 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
              <CardHeader className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">基础表单组件</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-400">
                      现代化的表单控件演示
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8 p-8">
                <div className="space-y-4">
                  <Label htmlFor="demo-input" className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    输入框
                  </Label>
                  <Input
                    id="demo-input"
                    placeholder="请输入内容..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="h-12 text-base rounded-lg border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900/30 transition-all duration-200"
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="demo-textarea" className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    多行文本
                  </Label>
                  <Textarea
                    id="demo-textarea"
                    placeholder="请输入多行内容..."
                    value={textareaValue}
                    onChange={(e) => setTextareaValue(e.target.value)}
                    rows={4}
                    className="text-base rounded-lg border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900/30 transition-all duration-200 resize-none"
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="demo-select" className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    下拉选择
                  </Label>
                  <Select value={selectValue} onValueChange={setSelectValue}>
                    <SelectTrigger id="demo-select" className="h-12 text-base rounded-lg border-slate-300 dark:border-slate-600">
                      <SelectValue placeholder="选择编程语言" />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg border-slate-200 dark:border-slate-700 shadow-lg">
                      <SelectItem value="cpp">C++</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleShowToast}
                  className="w-full h-12 text-base font-medium bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  显示Toast提示
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
              <CardHeader className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <Code className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">代码编辑器</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-400">
                      专业的代码编辑体验
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 p-8">
                <div className="space-y-4">
                  <Label htmlFor="code-language-select" className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    编程语言
                  </Label>
                  <Select value={selectedLanguage} onValueChange={(value: CodeLanguage) => setSelectedLanguage(value)}>
                    <SelectTrigger id="code-language-select" className="h-12 text-base rounded-lg border-slate-300 dark:border-slate-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg border-slate-200 dark:border-slate-700 shadow-lg">
                      <SelectItem value="cpp">C++</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                  <CodeEditor
                    value={codeValue}
                    onChange={setCodeValue}
                    language={selectedLanguage}
                    height="400px"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
              <CardHeader className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Type className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-50">富文本编辑器</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-400">
                      所见即所得的内容创作工具
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                  <RichTextEditor
                    value={richTextValue}
                    onChange={setRichTextValue}
                    height="400px"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="border-0 shadow-xl overflow-hidden bg-white dark:bg-slate-900 mb-8">
                <CardHeader className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
                  <div className="flex items-center gap-3">
                    <LayoutGrid className="h-5 w-5" />
                    <CardTitle className="text-xl font-bold">组件库</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <ComponentLibrarySidebar
                    onInsertComponent={(type) => {
                      toast({
                        title: '组件选择',
                        description: `选择了${type}组件`,
                        icon: CheckCircle2,
                      });
                    }}
                  />
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                      <Layers className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-50">关于SmartSlide</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-slate-700 dark:text-slate-300 mb-6">
                    SmartSlide Studio是一个功能强大的课件制作工具，支持模板编辑、代码嵌入、富文本编辑等多种功能。
                  </p>
                  <div className="space-y-4">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white">
                      开始使用
                    </Button>
                    <Button className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200">
                      查看示例
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">SmartSlide Studio</h3>
              <p className="text-slate-400 mb-6">
                专业的课件制作工具，让教学更高效、更生动。
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-slate-800 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </Button>
                <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-slate-800 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </Button>
                <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-slate-800 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </Button>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">功能</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">模板编辑</a></li>
                <li><a href="#" className="hover:text-white transition-colors">代码嵌入</a></li>
                <li><a href="#" className="hover:text-white transition-colors">富文本编辑</a></li>
                <li><a href="#" className="hover:text-white transition-colors">组件库</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">支持</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">文档</a></li>
                <li><a href="#" className="hover:text-white transition-colors">教程</a></li>
                <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
                <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">
            <p>© 2024 SmartSlide Studio. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default DemoPage;
