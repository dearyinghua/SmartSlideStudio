import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/renderer/components/ui/select';
import CodeEditor, { CodeLanguage } from '@/renderer/components/CodeEditor';

interface CodePlaceholderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (name: string, exampleData: string, language: CodeLanguage) => void;
}

function CodePlaceholderDialog({
  open,
  onOpenChange,
  onConfirm,
}: CodePlaceholderDialogProps) {
  const [name, setName] = useState('');
  const [exampleData, setExampleData] = useState('');
  const [language, setLanguage] = useState<CodeLanguage>('cpp');

  const handleConfirm = () => {
    if (!name.trim()) {
      return;
    }
    onConfirm(name.trim(), exampleData, language);
    setName('');
    setExampleData('');
    setLanguage('cpp');
    onOpenChange(false);
  };

  const handleCancel = () => {
    setName('');
    setExampleData('');
    setLanguage('cpp');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>添加代码占位符</DialogTitle>
          <DialogDescription>
            创建一个代码占位符，用于在模板中插入可编辑的代码内容
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="placeholder-name">
              占位名称 <span className="text-destructive">*</span>
            </Label>
            <Input
              id="placeholder-name"
              placeholder="请输入占位符名称"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="code-language">编程语言</Label>
            <Select value={language} onValueChange={(value: CodeLanguage) => setLanguage(value)}>
              <SelectTrigger id="code-language">
                <SelectValue placeholder="选择编程语言" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cpp">C++</SelectItem>
                <SelectItem value="python">Python</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="placeholder-example">占位样例</Label>
            <CodeEditor
              id="placeholder-example"
              value={exampleData}
              onChange={setExampleData}
              language={language}
              height="300px"
              placeholder="请输入代码样例..."
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            取消
          </Button>
          <Button onClick={handleConfirm} disabled={!name.trim()}>
            确认
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default CodePlaceholderDialog;
