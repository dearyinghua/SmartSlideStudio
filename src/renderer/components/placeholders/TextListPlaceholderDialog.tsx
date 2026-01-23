import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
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

interface TextListPlaceholderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (name: string, exampleData: string[]) => void;
}

function TextListPlaceholderDialog({
  open,
  onOpenChange,
  onConfirm,
}: TextListPlaceholderDialogProps) {
  const [name, setName] = useState('');
  const [items, setItems] = useState<string[]>(['']);

  const handleAddItem = () => {
    setItems([...items, '']);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleConfirm = () => {
    if (!name.trim()) {
      return;
    }
    const validItems = items.filter(item => item.trim());
    onConfirm(name.trim(), validItems);
    setName('');
    setItems(['']);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setName('');
    setItems(['']);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>添加文本列表占位符</DialogTitle>
          <DialogDescription>
            创建一个文本列表占位符，用于在模板中插入可编辑的文本列表内容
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
            <Label>占位样例</Label>
            <div className="space-y-2">
              {items.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder={`列表项 ${index + 1}`}
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                  />
                  {items.length > 1 && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleRemoveItem(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                  {index === items.length - 1 && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleAddItem}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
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

export default TextListPlaceholderDialog;
