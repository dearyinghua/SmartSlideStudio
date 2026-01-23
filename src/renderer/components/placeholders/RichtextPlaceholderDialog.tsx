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
import RichTextEditor from '@/renderer/components/RichTextEditor';

interface RichtextPlaceholderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (name: string, exampleData: string) => void;
}

function RichtextPlaceholderDialog({
  open,
  onOpenChange,
  onConfirm,
}: RichtextPlaceholderDialogProps) {
  const [name, setName] = useState('');
  const [exampleData, setExampleData] = useState('');

  const handleConfirm = () => {
    if (!name.trim()) {
      return;
    }
    onConfirm(name.trim(), exampleData);
    setName('');
    setExampleData('');
    onOpenChange(false);
  };

  const handleCancel = () => {
    setName('');
    setExampleData('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>添加富文本占位符</DialogTitle>
          <DialogDescription>
            创建一个富文本占位符，用于在模板中插入可编辑的富文本内容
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
            <Label htmlFor="placeholder-example">占位样例</Label>
            <RichTextEditor
              id="placeholder-example"
              value={exampleData}
              onChange={setExampleData}
              height="300px"
              placeholder="请输入富文本样例内容..."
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

export default RichtextPlaceholderDialog;
